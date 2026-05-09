// Word-level mask reveal — the signature heading animation
// Each word is wrapped in a `.split-word > span` so useGsapReveal can stagger them in

import { Fragment } from "react";
import { cn } from "@/lib/cn";

interface SplitTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div";
}

export const SplitText = ({ text, className, as: Tag = "h1" }: SplitTextProps) => {
  const words = text.split(/(\s+)/); // keep whitespace tokens so spacing survives
  return (
    <Tag className={cn("inline-block", className)}>
      {words.map((word, i) => {
        if (/^\s+$/.test(word)) return <Fragment key={i}>{word}</Fragment>;
        return (
          <span key={i} className="split-word">
            <span>{word}</span>
          </span>
        );
      })}
    </Tag>
  );
};
