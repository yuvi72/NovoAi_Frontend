import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { Sparkles, Code2, Lightbulb, BookOpen, PenLine, Sun, Moon } from "lucide-react";

import TypingIndicator from "./TypingIndicator";

import {
  createConversation,
  addMessage,
  updateMessageContent,
  updateConversationTitle,
} from "../../redux/slices/chatSlice";

import Message from "./Message";
import PromptInput from "./PromptInput";
import { getMockAIResponse } from "../../services/mockAI";
import { Menu } from "lucide-react";
import { setTheme } from "../../redux/slices/uiSlice";

interface ChatWindowProps {
  onMenuClick: () => void;
}

function ChatWindow({ onMenuClick }: ChatWindowProps) {
  const dispatch = useAppDispatch();
  const [prompt, setPrompt] = useState("");
  const theme = useAppSelector((state) => state.ui.theme);

  const [typingConversationId, setTypingConversationId] = useState<string | null>(null);
  const [streamingConversationId, setStreamingConversationId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { conversations, activeConversationId } = useAppSelector((state) => state.chat);

  const activeConversation = conversations.find((chat) => chat.id === activeConversationId);

  const messages = activeConversation?.messages || [];

  const isTyping = Boolean(
    typingConversationId === activeConversationId &&
      streamingConversationId !== activeConversationId,
  );
  const latestMessageContent = messages[messages.length - 1]?.content;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages.length, latestMessageContent, isTyping]);

  const handleSendMessage = async () => {
    const content = prompt.trim();

    if (!content || typingConversationId) return;

    let conversationId: string;

    if (!activeConversation) {
      conversationId = crypto.randomUUID();

      dispatch(
        createConversation({
          id: conversationId,
          title: content.slice(0, 40),
          messages: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
      );
    } else {
      conversationId = activeConversation.id;
    }

    if (activeConversation && messages.length === 0) {
      dispatch(
        updateConversationTitle({
          id: conversationId,
          title: content.slice(0, 40),
        }),
      );
    }

    dispatch(
      addMessage({
        conversationId,
        message: {
          id: crypto.randomUUID(),
          role: "user",
          content,
          createdAt: new Date().toISOString(),
        },
      }),
    );

    setPrompt("");
    setTypingConversationId(conversationId);

    try {
      const response = await getMockAIResponse();
      const assistantMessageId = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      const initialContent = response.slice(0, 2);

      setStreamingConversationId(conversationId);

      dispatch(
        addMessage({
          conversationId,
          message: {
            id: assistantMessageId,
            role: "assistant",
            content: initialContent,
            createdAt,
          },
        }),
      );

      for (let index = initialContent.length; index < response.length; index += 2) {
        dispatch(
          updateMessageContent({
            conversationId,
            messageId: assistantMessageId,
            content: response.slice(0, index + 2),
          }),
        );

        if (index + 2 < response.length) {
          await new Promise((resolve) => window.setTimeout(resolve, 20));
        }
      }
    } catch {
      dispatch(
        addMessage({
          conversationId,
          message: {
            id: crypto.randomUUID(),
            role: "assistant",
            content: "Sorry, something went wrong. Please try again.",
            createdAt: new Date().toISOString(),
          },
        }),
      );
    } finally {
      setStreamingConversationId(null);
      setTypingConversationId(null);
    }
  };

  const suggestions = [
    {
      icon: Lightbulb,
      title: "Explain something",
      description: "Explain a complex topic simply",
      prompt: "Explain how artificial intelligence works.",
    },
    {
      icon: Code2,
      title: "Write some code",
      description: "Debug or write a program",
      prompt: "Help me write a React component.",
    },
    {
      icon: BookOpen,
      title: "Learn something",
      description: "Explore a new topic",
      prompt: "Teach me something interesting about technology.",
    },
    {
      icon: PenLine,
      title: "Write something",
      description: "Create emails, posts and more",
      prompt: "Help me write a professional email.",
    },
  ];

  return (
    <div className="app-chat flex h-full min-h-0 flex-col">
      {/* Header */}
      <header
        className="app-border flex h-14 shrink-0 items-center
        justify-between border-b px-3 sm:px-6"
      >
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="app-hover rounded-lg p-2 md:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-violet-400" />
          <span className="font-medium">Nova AI</span>
        </div>

        <button
          type="button"
          onClick={() => dispatch(setTheme(theme === "dark" ? "light" : "dark"))}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          aria-pressed={theme === "light"}
          className="app-hover-strong app-muted flex items-center gap-2 rounded-lg p-2 sm:px-3 sm:py-2"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          <span className="hidden text-sm sm:inline">
            {theme === "dark" ? "Light theme" : "Dark theme"}
          </span>
        </button>
      </header>

      {/* Messages Area */}
      <div className="min-h-0 flex-1 overflow-y-auto px-3 sm:px-4">
        {messages.length === 0 ? (
          <div
            className="mx-auto flex min-h-full max-w-3xl flex-col items-center
            justify-center py-8 sm:py-10"
          >
            <div
              className="w-14 h-14 rounded-2xl bg-violet-600/20
              flex items-center justify-center mb-6"
            >
              <Sparkles size={30} className="text-violet-400" />
            </div>

            <h1
              className="text-center text-2xl font-semibold sm:text-4xl
              mb-3"
            >
              What can I help you with?
            </h1>

            <p className="app-muted mb-8 text-center sm:mb-10">Ask anything. Let's explore ideas together.</p>

            <div
              className="grid grid-cols-1 sm:grid-cols-2
              w-full gap-3 mb-8"
            >
              {suggestions.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.title}
                    onClick={() => setPrompt(item.prompt)}
                    className="app-border app-hover flex items-start gap-3
                      rounded-2xl border p-3 text-left sm:gap-4 sm:p-4
                      hover:border-violet-500/40
                      transition"
                  >
                    <Icon size={21} className="text-violet-400 mt-1" />

                    <div>
                      <p className="font-medium text-sm">{item.title}</p>

                      <p className="app-subtle mt-1 text-xs">{item.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto py-4">
            {messages.map((message) => (
              <Message key={message.id} message={message} />
            ))}

            {isTyping && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Prompt Input */}
      <PromptInput value={prompt} onChange={setPrompt} onSubmit={handleSendMessage} />
    </div>
  );
}

export default ChatWindow;
