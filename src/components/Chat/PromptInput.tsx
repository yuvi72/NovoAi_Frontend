import { useEffect, useRef, type KeyboardEvent } from "react";
import { Plus, Send } from "lucide-react";

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

function PromptInput({ value, onChange, onSubmit }: PromptInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";

    const maxHeight = 160;

    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;

    textarea.style.overflowY = textarea.scrollHeight > maxHeight ? "auto" : "hidden";
  }, [value]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <div className="app-safe-bottom mx-auto w-full max-w-3xl px-3 pt-2 sm:px-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="app-panel app-border rounded-3xl border p-2 shadow-lg sm:p-3"
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything..."
          rows={1}
          className="app-text w-full bg-transparent
            placeholder-gray-500 resize-none outline-none
            min-h-12 max-h-40 px-3 py-2"
        />

        <div className="flex items-center justify-between mt-2">
          <button
            type="button"
            className="app-muted app-hover rounded-full p-2 transition"
            title="Add attachment"
          >
            <Plus size={20} />
          </button>

          <button
            type="submit"
            disabled={!value.trim()}
            className="p-3 rounded-full bg-violet-600
              text-white hover:bg-violet-500
              disabled:opacity-40 disabled:cursor-not-allowed
              transition"
            title="Send message"
          >
            <Send size={18} />
          </button>
        </div>
      </form>

      <p className="app-subtle mt-2 text-center text-xs sm:mt-3">Nova AI can make mistakes. Check important information.</p>
    </div>
  );
}

export default PromptInput;
