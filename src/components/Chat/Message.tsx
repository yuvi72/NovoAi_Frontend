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
    <div className="my-4 overflow-hidden rounded-xl border border-white/10">
      <div className="flex items-center justify-between bg-[#303030] px-4 py-2">
        <span className="text-xs uppercase text-gray-300">
          {language || 'code'}
        </span>

        <button
          type="button"
          onClick={copyCode}
          className="flex items-center gap-2 text-xs text-gray-400 transition hover:text-white"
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
          background: '#171717',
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
      className={`group flex gap-4 py-5 ${
        isUser ? 'justify-end' : 'justify-start'
      }`}
    >
      {!isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-600">
          <Sparkles size={19} />
        </div>
      )}

      <div
        className={`min-w-0 max-w-[80%] ${
          isUser
            ? 'rounded-2xl bg-[#303030] px-5 py-3'
            : 'text-gray-200'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words text-sm leading-7">
            {message.content}
          </p>
        ) : (
          <div
            className="prose prose-invert max-w-none
              prose-p:leading-7 prose-headings:text-white
              prose-a:text-violet-400 prose-strong:text-white
              prose-code:text-violet-300"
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
                    className={`${className || ''} rounded bg-white/10 px-1 py-0.5`}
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
          className="mt-2 flex items-center gap-1.5 rounded px-1 py-1 text-xs text-gray-500 opacity-0 transition hover:text-white focus-visible:opacity-100 group-hover:opacity-100"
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
