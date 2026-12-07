"use client";

import { ProjectBlock } from "@/content/projects";
import { useHighlightedCode } from "@/hooks/use-highlighted-code";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "../ui/code-block";

type CodeBlockData = Extract<ProjectBlock, { type: "code" }>;

export function ProjectCodeBlock({ block }: { block: CodeBlockData }) {
  const lines = useHighlightedCode(block.code, block.language || "ansi");

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>{block.language}</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={block.code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers className="overflow-x-auto">
        {lines.map((line, lineIndex) => (
          <CodeBlockLine
            key={lineIndex}
            variant={
              lineIndex >= 5 && lineIndex <= 9 ? "highlighted" : "default"
            }
          >
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
