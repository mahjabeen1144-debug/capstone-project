'use client';

import { useChat } from '@ai-sdk/react';
import { useRef, useEffect } from 'react';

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

  const isEmpty = messages.length === 0;

  return (
    <div className="flex flex-col h-[500px] w-full max-w-md mx-auto border rounded-lg p-4 bg-white shadow-md">
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
        {isEmpty && !isLoading && (
          <div className="flex min-h-full items-center justify-center px-4 text-center">
            <p className="text-sm text-gray-500">
              No messages yet. Ask a question to get started.
            </p>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} w-full`}>
              <div className={`p-3 rounded-lg max-w-[80%] ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                <p className="text-sm whitespace-pre-wrap">{m.content}</p>
              </div>
            </div>

            {/* Tool Invocations States Rendering */}
            {m.toolInvocations?.map((toolInvocation) => {
              const { toolCallId, toolName, state } = toolInvocation;
              
              return (
                <div key={toolCallId} className="border rounded-lg p-4 my-2 bg-slate-900 text-white w-full max-w-[80%]">
                  {state === 'call' && (
                    <div className="text-yellow-400 animate-pulse text-sm">
                      ⏳ Calling tool `{toolName}`...
                    </div>
                  )}
                  {state === 'result' && (
                    <div className="bg-emerald-950 border border-emerald-500 rounded p-3 text-sm">
                      <h4 className="font-bold text-emerald-400 mb-1">System Status Card</h4>
                      <p>Service: {toolInvocation.result.service}</p>
                      <p>Status: <span className="text-green-300">{toolInvocation.result.status}</span></p>
                    </div>
                  )}
                  {state === 'error' && (
                    <div className="bg-red-950 border border-red-500 rounded p-3 text-red-300 text-sm">
                      ⚠️ Tool execution failed.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            <p className="font-medium">Something went wrong</p>
            <p className="mt-1">
              {error.message || 'Unable to reach the chat service. Please try again.'}
            </p>
            <button
              type="button"
              onClick={() => reload()}
              className="mt-3 rounded bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
            >
              Retry
            </button>
          </div>
        )}
        {isLoading && messages[messages.length - 1]?.role === 'user' && (
          <div className="flex justify-start">
            <div className="p-3 rounded-lg bg-gray-100 text-gray-500 text-sm animate-pulse">
              Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Ask something..."
          className="flex-1 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {isLoading ? (
          <button type="button" onClick={stop} className="px-4 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700">
            Stop
          </button>
        ) : (
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
            Send
          </button>
        )}
      </form>
    </div>
  );
}