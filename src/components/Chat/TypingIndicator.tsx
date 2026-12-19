import { Sparkles } from "lucide-react";

function TypingIndicator() {
  return (
    <div className="flex items-start gap-4 py-5">
      <div
        className="w-9 h-9 shrink-0 rounded-full bg-violet-600
        flex items-center justify-center"
      >
        <Sparkles size={19} className="text-white" />
      </div>

      <div className="flex items-center gap-1.5 pt-3">
        <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" />

        <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce [animation-delay:150ms]" />

        <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce [animation-delay:300ms]" />
      </div>
    </div>
  );
}

export default TypingIndicator;
