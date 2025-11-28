// components/SyntaxHighlighter.tsx
"use client";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface SyntaxHighlighterProps {
  language: string;
  content: string;
}

export default function CodeHighlighter({
  language,
  content,
}: SyntaxHighlighterProps) {
  return (
    <SyntaxHighlighter
      language={language}
      style={oneDark}
      customStyle={{
        margin: 0,
        borderRadius: "0 0 1rem 1rem",
        background: "#1a1b26",
        fontSize: "14px",
        lineHeight: "1.5",
      }}
      showLineNumbers
      wrapLines
    >
      {content}
    </SyntaxHighlighter>
  );
}
