import { Check, Copy, Sparkles } from 'lucide-react'
import { isValidElement, useState, type ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

interface CodeBlockProps {
  language?: string;
  children: ReactNode;
}

function CodeBlock({ language, children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const code = String(children).replace(/\n$/, '')

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Unable to copy code:', error)
    }
  }

  return (
    <div className="app-border my-4 overflow-hidden rounded-xl border">
      <div className="app-panel flex items-center justify-between px-4 py-2">
        <span className="app-muted text-xs uppercase">
          {language || 'code'}
        </span>

        <button
          type="button"
          onClick={copyCode}
          className="app-muted app-hover flex items-center gap-2 rounded px-1 text-xs transition"
          aria-label={copied ? 'Code copied' : 'Copy code'}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy code'}
        </button>
      </div>

      <SyntaxHighlighter
        language={language || 'text'}
        style={oneDark}
        customStyle={{
          margin: 0,
          padding: '16px',
          background: 'var(--app-code-bg)',
          fontSize: '13px',
        }}
        wrapLongLines
      >
        {code}
      </SyntaxHighlighter>
    </div>
  )
}

interface MessageProps {
  message: {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    createdAt: string;
  };
}

function Message({ message }: MessageProps) {
  const isUser = message.role === 'user'
  const [copied, setCopied] = useState(false)

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Unable to copy message:', error)
    }
  }

  return (
    <div
      className={`group flex gap-2 py-4 sm:gap-4 sm:py-5 ${
        isUser ? 'justify-end' : 'justify-start'
      }`}
    >
      {!isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 sm:h-9 sm:w-9">
          <Sparkles size={19} />
        </div>
      )}

      <div
        className={`min-w-0 ${
          isUser
            ? 'app-message-user max-w-[92%] rounded-2xl px-3 py-3 sm:max-w-[80%] sm:px-5'
            : 'app-text max-w-[calc(100%-2.5rem)] sm:max-w-[calc(100%-3.25rem)]'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words text-sm leading-7">
            {message.content}
          </p>
        ) : (
          <div
            className="prose app-prose max-w-none
              prose-p:leading-7"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                pre: ({ children }) => {
                  const firstChild = Array.isArray(children)
                    ? children[0]
                    : children
                  const codeElement = isValidElement<{
                    className?: string;
                    children?: ReactNode;
                  }>(firstChild)
                    ? firstChild
                    : null
                  const className = codeElement?.props.className || ''
                  const match = /language-([\w+#.-]+)/.exec(className)
                  const code = codeElement?.props.children ?? children

                  return (
                    <CodeBlock language={match?.[1]}>
                      {code}
                    </CodeBlock>
                  )
                },
                code: ({ className, children }) => (
                  <code
                    className={`${className || ''} app-inline-code rounded px-1 py-0.5`}
                  >
                    {children}
                  </code>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}

        <button
          type="button"
          onClick={copyMessage}
          className="app-subtle app-hover mt-2 flex items-center gap-1.5 rounded px-1 py-1 text-xs opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
          aria-label={copied ? 'Message copied' : 'Copy message'}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

export default Message
