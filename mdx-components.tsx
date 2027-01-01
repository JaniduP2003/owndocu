import type { MDXComponents } from "mdx/types";
import { Copy, Show } from "@/components/controls";

export function useMDXComponents(): MDXComponents {
  return {
    Show,
    // the highlighter wraps each block in a <figure>; drop it so .code stays a direct child of the article
    figure: ({ children }) => <>{children}</>,
    pre: (props) => {
      const { "data-language": language } = props as { "data-language"?: string };
      return (
        <div className="code">
          <div className="bar">
            <span>{language ?? "text"}</span>
            <Copy />
          </div>
          <pre {...props} />
        </div>
      );
    },
  };
}
