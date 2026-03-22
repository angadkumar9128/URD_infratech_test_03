import { readFile } from "node:fs/promises";
import path from "node:path";

type RawKnowledgeEntry = {
  id?: unknown;
  title?: unknown;
  keywords?: unknown;
  content?: unknown;
};

type RawKnowledgePayload = {
  version?: unknown;
  entries?: unknown;
};

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const jsonPath = path.resolve(
  process.cwd(),
  process.argv[2] || "src/data/chatKnowledgeBase_raw_data.json",
);

const errors: string[] = [];
const warnings: string[] = [];

const validateEntry = (entry: RawKnowledgeEntry, index: number, ids: Set<string>) => {
  const prefix = `entries[${index}]`;

  if (!isNonEmptyString(entry.id)) {
    errors.push(`${prefix}.id must be a non-empty string.`);
  } else {
    if (!/^[a-z0-9_/-]+$/i.test(entry.id)) {
      warnings.push(
        `${prefix}.id has uncommon characters. Prefer letters, numbers, underscore, hyphen, slash.`,
      );
    }
    const lowered = entry.id.toLowerCase();
    if (ids.has(lowered)) {
      errors.push(`${prefix}.id is duplicated: "${entry.id}".`);
    }
    ids.add(lowered);
  }

  if (!isNonEmptyString(entry.title)) {
    errors.push(`${prefix}.title must be a non-empty string.`);
  }

  if (!Array.isArray(entry.keywords)) {
    errors.push(`${prefix}.keywords must be an array of strings.`);
  } else {
    if (entry.keywords.length === 0) {
      errors.push(`${prefix}.keywords should not be empty.`);
    }

    const seenKeywords = new Set<string>();
    entry.keywords.forEach((keyword, keyIndex) => {
      if (!isNonEmptyString(keyword)) {
        errors.push(`${prefix}.keywords[${keyIndex}] must be a non-empty string.`);
        return;
      }

      const normalized = keyword.trim().toLowerCase();
      if (seenKeywords.has(normalized)) {
        warnings.push(`${prefix}.keywords has duplicate value "${keyword}".`);
      }
      seenKeywords.add(normalized);
    });
  }

  if (!isNonEmptyString(entry.content)) {
    errors.push(`${prefix}.content must be a non-empty string.`);
  } else if (entry.content.trim().length < 40) {
    warnings.push(`${prefix}.content is very short; retrieval quality may be weak.`);
  }
};

const validate = async () => {
  let rawText = "";
  try {
    rawText = await readFile(jsonPath, "utf8");
  } catch (error) {
    const message = (error as Error)?.message || String(error);
    console.error(`Cannot read file: ${jsonPath}`);
    console.error(message);
    process.exit(1);
  }

  let parsed: RawKnowledgePayload;
  try {
    parsed = JSON.parse(rawText) as RawKnowledgePayload;
  } catch (error) {
    const message = (error as Error)?.message || String(error);
    console.error(`Invalid JSON in ${jsonPath}`);
    console.error(message);
    process.exit(1);
    return;
  }

  if (typeof parsed !== "object" || parsed === null) {
    errors.push("Root JSON value must be an object.");
  }

  if (
    parsed.version !== undefined &&
    (typeof parsed.version !== "number" || Number.isNaN(parsed.version))
  ) {
    errors.push("version must be a number when provided.");
  }

  if (!Array.isArray(parsed.entries)) {
    errors.push("entries must be an array.");
  } else {
    if (parsed.entries.length === 0) {
      warnings.push("entries array is empty.");
    }

    const ids = new Set<string>();
    parsed.entries.forEach((entry, index) => {
      if (typeof entry !== "object" || entry === null) {
        errors.push(`entries[${index}] must be an object.`);
        return;
      }
      validateEntry(entry as RawKnowledgeEntry, index, ids);
    });
  }

  if (warnings.length > 0) {
    console.log("Knowledge base validation warnings:");
    warnings.forEach((warning) => console.log(`- ${warning}`));
  }

  if (errors.length > 0) {
    console.error("Knowledge base validation failed:");
    errors.forEach((error) => console.error(`- ${error}`));
    process.exit(1);
    return;
  }

  const count = Array.isArray(parsed.entries) ? parsed.entries.length : 0;
  console.log(
    `Knowledge base JSON is valid. Entries: ${count}. File: ${path.relative(process.cwd(), jsonPath)}`,
  );
};

void validate();
