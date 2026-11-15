import React, { useMemo } from "react";
import katex from "katex";

/**
 * MathRenderer: Parses text containing LaTeX inline math ($...$)
 * and block math ($$...$$) along with simple Markdown bold (**...**)
 * and renders high-quality mathematical typography via KaTeX.
 */
export function MathRenderer({ content = "", className = "" }) {
  const renderedElements = useMemo(() => {
    if (!content) return null;

    // Split text by block math ($$...$$) first
    const blockParts = content.split(/\$\$([\s\S]*?)\$\$/g);

    return blockParts.map((blockPart, blockIdx) => {
      // Odd indices are block math expressions
      if (blockIdx % 2 === 1) {
        try {
          const html = katex.renderToString(blockPart.trim(), {
            displayMode: true,
            throwOnError: false
          });
          return (
            <div
              key={`block-${blockIdx}`}
              className="katex-block-wrapper"
              style={{ margin: "10px 0", overflowX: "auto" }}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch (e) {
          return (
            <div key={`block-${blockIdx}`} className="katex-error">
              {blockPart}
            </div>
          );
        }
      }

      // Even indices contain normal text and inline math ($...$)
      const inlineParts = blockPart.split(/\$([^$]+?)\$/g);

      return (
        <span key={`inline-wrapper-${blockIdx}`}>
          {inlineParts.map((part, inlineIdx) => {
            // Odd indices are inline math expressions
            if (inlineIdx % 2 === 1) {
              try {
                const html = katex.renderToString(part.trim(), {
                  displayMode: false,
                  throwOnError: false
                });
                return (
                  <span
                    key={`inline-${inlineIdx}`}
                    className="katex-inline-wrapper"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              } catch (e) {
                return <span key={`inline-${inlineIdx}`}>{part}</span>;
              }
            }

            // Normal text: format paragraphs and bold (**...**)
            return formatMarkdownText(part, `text-${blockIdx}-${inlineIdx}`);
          })}
        </span>
      );
    });
  }, [content]);

  return <div className={`math-rendered-content ${className}`}>{renderedElements}</div>;
}

function formatMarkdownText(text, keyPrefix) {
  if (!text) return null;

  // Split by newlines
  const lines = text.split("\n");

  return lines.map((line, lIdx) => {
    // Process **bold**
    const boldParts = line.split(/\*\*(.*?)\*\*/g);

    const formattedLine = boldParts.map((bPart, bIdx) => {
      if (bIdx % 2 === 1) {
        return <strong key={`${keyPrefix}-b-${lIdx}-${bIdx}`}>{bPart}</strong>;
      }
      return bPart;
    });

    return (
      <React.Fragment key={`${keyPrefix}-l-${lIdx}`}>
        {formattedLine}
        {lIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}
