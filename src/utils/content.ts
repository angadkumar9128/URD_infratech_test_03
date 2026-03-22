export const normalizeRichTextInput = (input: string) => {
  let value = (input || "").trim();

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    try {
      const parsed = JSON.parse(value);
      if (typeof parsed === "string") value = parsed;
    } catch {
      // Keep original value if not a JSON-stringified text block.
    }
  }

  value = value
    .replace(/\\\\r\\\\n|\\\\n|\\\\r|\\r\\n|\\n|\\r/g, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/\u00a0/g, " ");

  value = value.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex: string) =>
    String.fromCharCode(parseInt(hex, 16)),
  );

  value = value.replace(/\\([`*_{}\[\]()#+\-.!>|])/g, "$1");

  const fencedBlock = value.match(/^```(?:markdown|md|txt)?\s*\n([\s\S]*?)\n```$/i);
  if (fencedBlock?.[1]) {
    value = fencedBlock[1].trim();
  }

  return value.trim();
};

export const hasHtmlMarkup = (input: string) =>
  /<\/?[a-z][a-z0-9-]*(\s[^<>]*)?>/i.test(
    (input || "")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/`[^`]*`/g, " "),
  );

export const isLikelyMarkdown = (input: string) => {
  const value = normalizeRichTextInput(input || "");
  return /(^|\n)\s{0,3}(#{1,6}\s|[-*+]\s|\d+\.\s|>\s|```)|(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|^\s*---+\s*$)/m.test(
    value,
  );
};

export const stripMarkupToPlainText = (input: string) => {
  const normalized = normalizeRichTextInput(input);

  const withoutCodeFence = normalized.replace(/```([\s\S]*?)```/g, " $1 ");
  const withoutHtml = withoutCodeFence.replace(/<[^>]+>/g, " ");
  const withoutImages = withoutHtml.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, " $1 ");
  const withoutLinks = withoutImages.replace(/\[([^\]]+)\]\(([^)]+)\)/g, " $1 ");
  const withoutHeadings = withoutLinks.replace(/^\s{0,3}#{1,6}\s+/gm, "");
  const withoutQuotes = withoutHeadings.replace(/^\s{0,3}>\s?/gm, "");
  const withoutListBullets = withoutQuotes
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "");
  const withoutInlineCode = withoutListBullets.replace(/`([^`]+)`/g, " $1 ");
  const withoutTablePipes = withoutInlineCode.replace(/\|/g, " ");
  const withoutMarkdownTokens = withoutTablePipes.replace(/(\*\*|__|\*|_|~~)/g, "");

  return withoutMarkdownTokens.replace(/\s+/g, " ").trim();
};

export const getPlainTextExcerpt = (input: string, maxChars = 180) => {
  const plain = stripMarkupToPlainText(input);
  if (!plain) return "";
  if (plain.length <= maxChars) return plain;
  return `${plain.slice(0, maxChars).trim()}...`;
};
