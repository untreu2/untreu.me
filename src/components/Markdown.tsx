import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          img: ({ src, alt }) => typeof src === 'string' && /^images\/[a-z0-9-]+\.(jpg|png)$/.test(src)
            ? <img src={`/essays/${src}`} alt={alt ?? ''} className="mx-auto h-auto max-w-full" />
            : null,
          a: ({ href, children, title }) => {
            const isExternal = /^https?:\/\//.test(href ?? '')
            return (
              <a
                href={href}
                title={title}
                {...(isExternal
                  ? { target: '_blank', rel: 'noreferrer noopener' }
                  : {})}
              >
                {children}
              </a>
            )
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
