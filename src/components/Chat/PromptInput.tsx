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
    <div className="w-full max-w-3xl mx-auto px-4 pb-5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="bg-[#303030] border border-white/10
          rounded-3xl p-3 shadow-lg"
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything..."
          rows={1}
          className="w-full bg-transparent text-white
            placeholder-gray-500 resize-none outline-none
            px-3 py-2 min-h-12 max-h-40"
        />

        <div className="flex items-center justify-between mt-2">
          <button
            type="button"
            className="p-2 rounded-full text-gray-400
              hover:bg-white/10 transition"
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

      <p className="text-center text-xs text-gray-500 mt-3">Nova AI can make mistakes. Check important information.</p>
    </div>
  );
}

export default PromptInput;
