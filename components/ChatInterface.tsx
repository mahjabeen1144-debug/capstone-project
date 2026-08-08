'use client';

import { useChat } from '@ai-sdk/react';
import { useRef, useEffect } from 'react';
import { ChatMessageList } from '@/components/ChatMessageList';

export default function ChatInterface() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    stop,
    error,
    reload,
  } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, error]);

  return (
    <div className="mx-auto flex h-[500px] w-full max-w-md flex-col rounded-lg border bg-white p-4 shadow-md">
      <ChatMessageList
        messages={messages}
        isLoading={isLoading}
        error={error ?? null}
        onRetry={reload}
      />
      <div ref={messagesEndRef} />

      <form onSubmit={handleSubmit} className="flex gap-2">
        <label htmlFor="chat-message" className="sr-only">
          Message
        </label>
        <input
          id="chat-message"
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Ask something..."
          className="flex-1 rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {isLoading ? (
          <button
            type="button"
            onClick={stop}
            className="rounded bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
          >
            Stop
          </button>
        ) : (
          <button
            type="submit"
            className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            Send
          </button>
        )}
      </form>
    </div>
  );
}
