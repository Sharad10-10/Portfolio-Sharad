"use client";

import React, { useEffect, useRef, useState } from "react";
import { FaPaperPlane, FaRobot, FaTimes, FaTrashAlt } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import MenuBar from "../MenuBar/MenuBar";

const SUGGESTED_PROMPTS = [
  "Summarize Sharad's experience",
  "Tell me about the Microservices E-commerce app",
  "What is his tech stack?",
  "Is he available for hire?",
];

const INITIAL_MESSAGE = {
  role: "assistant",
  content:
    "Hi! I'm Sharad's AI portfolio assistant. Ask me anything about his projects, technical skills, IT & development experience, or availability.",
};

const MAX_CHARS = 500;

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [messages, isOpen]);

  const sendMessage = async (textToSend) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isLoading) return;

    const userMessage = { role: "user", content: trimmed.slice(0, MAX_CHARS) };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.filter((m, idx) => idx > 0 || m.role === "user"),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data?.success) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              data?.message ||
              "Sorry, I couldn't process that right now. Please try the contact form below!",
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Network error while reaching the assistant. Please try again or use the contact form!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleClear = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  const scrollToContact = () => {
    setIsOpen(false);
    document
      .getElementById("contactSection")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
        className="fixed right-4 bottom-20 z-50 flex cursor-pointer items-center gap-2 rounded-full border border-white/50 bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-[0_10px_30px_rgba(79,70,229,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_35px_rgba(79,70,229,0.45)] sm:right-6 sm:bottom-5"
      >
        {isOpen ? (
          <>
            <FaTimes className="text-sm" />
            <span>Close</span>
          </>
        ) : (
          <>
            <HiSparkles className="text-base" />
            <span>Ask Sharad's AI</span>
            <kbd className="hidden rounded bg-white/20 px-1.5 py-0.5 font-mono text-[10px] sm:inline-block">
              ⌘K
            </kbd>
          </>
        )}
      </button>

      {/* macOS Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Sharad AI Portfolio Assistant"
          className="fixed right-4 bottom-34 z-50 flex h-[480px] max-h-[75vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-white/60 bg-white/85 shadow-[0_24px_60px_rgba(15,23,42,0.22)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/90 dark:shadow-[0_24px_60px_rgba(0,0,0,0.6)] sm:right-6 sm:bottom-18"
        >
          <MenuBar
            menubarTitle="~/ask-sharad-ai"
            rightSlot={
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleClear}
                  title="Clear conversation"
                  aria-label="Clear conversation"
                  className="cursor-pointer rounded p-1 text-slate-500 transition hover:bg-black/5 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <FaTrashAlt className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  aria-label="Close AI Assistant"
                  className="cursor-pointer rounded p-1 text-slate-500 transition hover:bg-black/5 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <FaTimes className="text-xs" />
                </button>
              </div>
            }
          />

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((msg, idx) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={idx}
                  className={`flex items-start gap-2.5 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600/15 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-400">
                      <FaRobot className="text-xs" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      isUser
                        ? "rounded-br-sm bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm"
                        : "rounded-bl-sm border border-black/5 bg-white/90 text-slate-700 shadow-xs dark:border-white/10 dark:bg-slate-800/90 dark:text-slate-200"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600/15 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-400">
                  <FaRobot className="text-xs" />
                </div>
                <div className="rounded-2xl rounded-bl-sm border border-black/5 bg-white/90 px-4 py-2.5 text-slate-500 dark:border-white/10 dark:bg-slate-800/90 dark:text-slate-400">
                  <span className="inline-flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500" />
                  </span>
                </div>
              </div>
            )}

            {/* Quick Starter Chips */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-2">
                <p className="mb-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Suggested questions:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="cursor-pointer rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-left text-xs font-medium text-indigo-700 transition hover:bg-indigo-500/20 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300 dark:hover:bg-indigo-400/20"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input & Quick Actions */}
          <div className="border-t border-black/5 bg-white/60 p-3 backdrop-blur-md dark:border-white/10 dark:bg-slate-900/70">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={MAX_CHARS}
                placeholder="Ask about Sharad's projects, skills..."
                className="flex-1 rounded-xl border border-black/10 bg-white/90 px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-800 dark:text-white"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FaPaperPlane className="text-xs" />
              </button>
            </form>

            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>
                {input.length}/{MAX_CHARS}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="cursor-pointer font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Contact Form
                </button>
                <a
                  href="/Sharad_Ghimire_Resume.pdf"
                  download
                  className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
