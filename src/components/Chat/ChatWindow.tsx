import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { Sparkles, Code2, Lightbulb, BookOpen, PenLine } from "lucide-react";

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

interface ChatWindowProps {
  onMenuClick: () => void;
}

function ChatWindow({ onMenuClick }: ChatWindowProps) {
  const dispatch = useAppDispatch();
  const [prompt, setPrompt] = useState("");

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
    <div className="flex flex-col h-full bg-[#212121] text-white">
      {/* Header */}
      <header
        className="h-14 shrink-0 flex items-center
        justify-between px-6 border-b border-white/10"
      >
        <button onClick={onMenuClick} className="p-2 rounded-lg hover:bg-white/10 md:hidden">
          <Menu size={21} />
        </button>

        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-violet-400" />
          <span className="font-medium">Nova AI</span>
        </div>

        <button
          className="text-sm text-gray-300 bg-white/5
          hover:bg-white/10 px-3 py-2 rounded-lg"
        >
          Nova Model
        </button>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4">
        {messages.length === 0 ? (
          <div
            className="h-full flex flex-col items-center
            justify-center max-w-3xl mx-auto"
          >
            <div
              className="w-14 h-14 rounded-2xl bg-violet-600/20
              flex items-center justify-center mb-6"
            >
              <Sparkles size={30} className="text-violet-400" />
            </div>

            <h1
              className="text-3xl sm:text-4xl font-semibold
              text-center mb-3"
            >
              What can I help you with?
            </h1>

            <p className="text-gray-400 text-center mb-10">Ask anything. Let's explore ideas together.</p>

            <div
              className="grid grid-cols-1 sm:grid-cols-2
              gap-3 w-full mb-8"
            >
              {suggestions.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.title}
                    onClick={() => setPrompt(item.prompt)}
                    className="flex items-start gap-4 text-left
                      p-4 rounded-2xl border border-white/10
                      hover:bg-white/5 hover:border-violet-500/40
                      transition"
                  >
                    <Icon size={21} className="text-violet-400 mt-1" />

                    <div>
                      <p className="font-medium text-sm">{item.title}</p>

                      <p className="text-xs text-gray-500 mt-1">{item.description}</p>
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
