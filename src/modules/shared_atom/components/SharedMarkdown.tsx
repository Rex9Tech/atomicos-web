// src/modules/shared_atom/components/SharedMarkdown.tsx

import React from "react";

interface ISharedMarkdownProps {
  content: string;
}

const renderInline = (text: string): React.ReactNode[] => {
  const nodes: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = pattern.exec(text);
  let keyIndex = 0;

  while (match !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong
          key={`b-${keyIndex++}`}
          className="font-semibold text-base-content"
        >
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(
        <em key={`i-${keyIndex++}`} className="italic text-base-content/95">
          {token.slice(1, -1)}
        </em>,
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={`c-${keyIndex++}`}
          className="rounded-md bg-base-200 px-1.5 py-0.5 font-mono text-caption text-primary"
        >
          {token.slice(1, -1)}
        </code>,
      );
    }

    lastIndex = pattern.lastIndex;
    match = pattern.exec(text);
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
};

type MarkdownBlock =
  | { kind: "heading"; level: number; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "paragraph"; text: string };

const parseBlocks = (content: string): MarkdownBlock[] => {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    const headingMatch = /^(#{1,3})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      blocks.push({
        kind: "heading",
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i += 1;
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      blocks.push({ kind: "ul", items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push({ kind: "ol", items });
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim().length > 0 &&
      !/^(#{1,3})\s+/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    if (paraLines.length > 0) {
      blocks.push({ kind: "paragraph", text: paraLines.join(" ") });
    }
  }

  return blocks;
};

export const SharedMarkdown: React.FC<ISharedMarkdownProps> = ({ content }) => {
  const blocks = parseBlocks(content);

  return (
    <div className="space-y-3.5 text-body-s sm:text-base leading-relaxed text-base-content/90">
      {blocks.map((block, index) => {
        if (block.kind === "heading") {
          const sizeClass =
            block.level === 1
              ? "text-lg sm:text-xl font-bold text-base-content pt-1"
              : "text-base sm:text-lg font-semibold text-base-content pt-1";
          return (
            <h3 key={`h-${index}`} className={sizeClass}>
              {renderInline(block.text)}
            </h3>
          );
        }

        if (block.kind === "ul") {
          return (
            <ul key={`ul-${index}`} className="space-y-2 pl-1">
              {block.items.map((item, itemIdx) => (
                <li key={`uli-${itemIdx}`} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span className="flex-1">{renderInline(item)}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.kind === "ol") {
          return (
            <ol key={`ol-${index}`} className="space-y-2 pl-1">
              {block.items.map((item, itemIdx) => (
                <li key={`oli-${itemIdx}`} className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-caption font-semibold text-primary shrink-0">
                    {itemIdx + 1}.
                  </span>
                  <span className="flex-1">{renderInline(item)}</span>
                </li>
              ))}
            </ol>
          );
        }

        return (
          <p key={`p-${index}`} className="text-base-content/90">
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
};
