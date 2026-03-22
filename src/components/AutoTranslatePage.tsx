import { useEffect, useRef, type MutableRefObject } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { translateText } from "../services/translationService";

type TranslatableTextNode = Text & {
  __urdOriginalText?: string;
};

const BLOCKED_PARENTS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE"]);
const TRANSLATABLE_ATTRIBUTES = ["placeholder", "title", "aria-label", "alt"] as const;

const normalizeLanguage = (value: string) => (value || "en").toLowerCase().split("-")[0];

const shouldTranslateText = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length < 2) return false;
  if (/^[-+\d\s.,:%()]+$/.test(trimmed)) return false;
  if (/https?:\/\//i.test(trimmed)) return false;
  if (!/[a-z]/i.test(trimmed)) return false;
  return true;
};

const preserveSpacing = (original: string, translated: string) => {
  const leading = original.match(/^\s*/)?.[0] || "";
  const trailing = original.match(/\s*$/)?.[0] || "";
  return `${leading}${translated}${trailing}`;
};

const getRoot = () => document.getElementById("root") || document.body;

const toDataKey = (attr: (typeof TRANSLATABLE_ATTRIBUTES)[number]) =>
  `urdOrig${attr
    .replace(/-([a-z])/g, (_, char: string) => char.toUpperCase())
    .replace(/^([a-z])/, (_, char: string) => char.toUpperCase())}`;

const collectTextNodes = (root: HTMLElement) => {
  const nodes: TranslatableTextNode[] = [];

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => {
      const textNode = node as Text;
      const parent = textNode.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;

      if (parent.closest("[data-no-auto-translate='true']")) {
        return NodeFilter.FILTER_REJECT;
      }

      if (BLOCKED_PARENTS.has(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }

      if (!shouldTranslateText(textNode.nodeValue || "")) {
        return NodeFilter.FILTER_REJECT;
      }

      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let current = walker.nextNode();
  while (current) {
    nodes.push(current as TranslatableTextNode);
    current = walker.nextNode();
  }

  return nodes;
};

const applyLanguageToTextNodes = async (
  textNodes: TranslatableTextNode[],
  language: string,
  runToken: number,
  runTokenRef: MutableRefObject<number>,
) => {
  const groups = new Map<string, TranslatableTextNode[]>();

  for (const node of textNodes) {
    if (!node.isConnected) continue;

    if (typeof node.__urdOriginalText !== "string") {
      node.__urdOriginalText = node.nodeValue || "";
    }

    const original = node.__urdOriginalText || "";

    if (language === "en") {
      if (node.nodeValue !== original) {
        node.nodeValue = original;
      }
      continue;
    }

    const key = original.trim();
    if (!shouldTranslateText(key)) continue;

    const bucket = groups.get(key);
    if (bucket) {
      bucket.push(node);
    } else {
      groups.set(key, [node]);
    }
  }

  if (language === "en") return;

  const tasks = Array.from(groups.entries()).map(async ([source, nodes]) => {
    const translated = await translateText(source, language);
    if (runTokenRef.current !== runToken) return;

    for (const node of nodes) {
      if (!node.isConnected) continue;
      const original = node.__urdOriginalText || node.nodeValue || "";
      const nextValue = preserveSpacing(original, translated);
      if (node.nodeValue !== nextValue) {
        node.nodeValue = nextValue;
      }
    }
  });

  await Promise.all(tasks);
};

const applyLanguageToAttributes = async (
  root: HTMLElement,
  language: string,
  runToken: number,
  runTokenRef: MutableRefObject<number>,
) => {
  const elements = root.querySelectorAll<HTMLElement>("[placeholder],[title],[aria-label],[alt]");

  if (!elements.length) return;

  const groups = new Map<string, Array<{ element: HTMLElement; attr: (typeof TRANSLATABLE_ATTRIBUTES)[number] }>>();

  for (const element of elements) {
    if (element.closest("[data-no-auto-translate='true']")) continue;

    for (const attr of TRANSLATABLE_ATTRIBUTES) {
      const value = element.getAttribute(attr);
      if (!value || !shouldTranslateText(value)) continue;

      const dataKey = toDataKey(attr);
      const asRecord = element.dataset as Record<string, string | undefined>;
      if (!asRecord[dataKey]) {
        asRecord[dataKey] = value;
      }

      const original = asRecord[dataKey] || value;
      if (language === "en") {
        if (element.getAttribute(attr) !== original) {
          element.setAttribute(attr, original);
        }
        continue;
      }

      const key = original.trim();
      if (!shouldTranslateText(key)) continue;

      const bucket = groups.get(key);
      if (bucket) {
        bucket.push({ element, attr });
      } else {
        groups.set(key, [{ element, attr }]);
      }
    }
  }

  if (language === "en") return;

  const tasks = Array.from(groups.entries()).map(async ([source, targets]) => {
    const translated = await translateText(source, language);
    if (runTokenRef.current !== runToken) return;

    for (const target of targets) {
      if (!target.element.isConnected) continue;
      if (target.element.getAttribute(target.attr) !== translated) {
        target.element.setAttribute(target.attr, translated);
      }
    }
  });

  await Promise.all(tasks);
};

const AutoTranslatePage = () => {
  const { i18n } = useTranslation();
  const location = useLocation();
  const runTokenRef = useRef(0);
  const isRunningRef = useRef(false);
  const mutationDebounceRef = useRef<number | null>(null);

  useEffect(() => {
    const language = normalizeLanguage(i18n.language);

    const runTranslationPass = async () => {
      const runToken = ++runTokenRef.current;
      isRunningRef.current = true;

      try {
        await new Promise((resolve) => setTimeout(resolve, 0));

        const root = getRoot();
        const textNodes = collectTextNodes(root);

        await applyLanguageToTextNodes(textNodes, language, runToken, runTokenRef);
        await applyLanguageToAttributes(root, language, runToken, runTokenRef);
      } finally {
        isRunningRef.current = false;
      }
    };

    const queuePass = () => {
      if (mutationDebounceRef.current !== null) {
        window.clearTimeout(mutationDebounceRef.current);
      }
      mutationDebounceRef.current = window.setTimeout(() => {
        mutationDebounceRef.current = null;
        void runTranslationPass();
      }, 80);
    };

    void runTranslationPass();

    const root = getRoot();
    const observer = new MutationObserver(() => {
      if (isRunningRef.current) return;
      queuePass();
    });

    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...TRANSLATABLE_ATTRIBUTES],
    });

    return () => {
      observer.disconnect();
      if (mutationDebounceRef.current !== null) {
        window.clearTimeout(mutationDebounceRef.current);
        mutationDebounceRef.current = null;
      }
      isRunningRef.current = false;
      runTokenRef.current += 1;
    };
  }, [location.pathname, location.search, location.hash, location.key, i18n.language]);

  return null;
};

export default AutoTranslatePage;
