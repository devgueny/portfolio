import Image from "next/image";
import type { ProjectBlock } from "@/content/projects";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "../ui/code-block";

type Props = {
  blocks: ProjectBlock[];
};

export default function ProjectContentRenderer({ blocks }: Props) {
  return (
    <div className="space-y-8">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p
                key={index}
                className="whitespace-pre-line text-[15px] leading-8 text-muted"
              >
                {block.text}
              </p>
            );

          case "image":
            return (
              <figure key={index} className="space-y-3">
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={1600}
                  height={1000}
                  className="h-auto w-full rounded-xl object-cover"
                />

                {block.caption && (
                  <figcaption className="text-sm text-muted">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "video":
            return (
              <figure key={index} className="space-y-3">
                <video
                  src={block.src}
                  controls
                  playsInline
                  className="w-full rounded-xl"
                />

                {block.caption && (
                  <figcaption className="text-sm text-muted">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "code":
            return (
              <CodeBlock key={index}>
                <CodeBlockHeader>
                  <CodeBlockTitle>{block.language}</CodeBlockTitle>
                  <CodeBlockActions>
                    <CodeBlockCopyButton value={block.code} />
                  </CodeBlockActions>
                </CodeBlockHeader>
                <CodeBlockContent>{block.code}</CodeBlockContent>
              </CodeBlock>
            );

          case "list":
            return (
              <ul
                key={index}
                className="list-disc space-y-2 pl-6 text-[15px] leading-7 text-muted"
              >
                {block.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            );

          case "quote":
            return (
              <blockquote
                key={index}
                className="border-l-2 border-foreground/30 pl-5 text-lg italic"
              >
                <p>{block.text}</p>

                {block.author && (
                  <footer className="mt-2 text-sm text-muted">
                    — {block.author}
                  </footer>
                )}
              </blockquote>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
