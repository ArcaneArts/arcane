import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export type MarkdownViewProps = {
  markdown: string;
  label?: string;
  allowImages?: boolean;
};

export function MarkdownView({ markdown, label = 'Markdown', allowImages = false }: MarkdownViewProps) {
  return <section className="arc-markdown" aria-label={label}>
    <Markdown skipHtml remarkPlugins={[remarkGfm]} components={{
      img: ({ src, alt, title }) => allowImages && src ? <img src={src} alt={alt ?? ''} title={title} loading="lazy" /> : <span>{alt}</span>,
      table: ({ children }) => <div role="region" aria-label="Scrollable table" tabIndex={0} className="arc-markdown-scroll"><table>{children}</table></div>,
      a: ({ href, title, children }) => href ? <a href={href} title={title}>{children}</a> : <span>{children}</span>,
    }}>{markdown}</Markdown>
  </section>;
}
