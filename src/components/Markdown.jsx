import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const plugins = [remarkGfm];

// Raw HTML in posts is ignored and unsafe links are dropped by react-markdown.
const Markdown = ({ children }) => (
  <div className="post">
    <ReactMarkdown remarkPlugins={plugins}>{children}</ReactMarkdown>
  </div>
);

export default Markdown;
