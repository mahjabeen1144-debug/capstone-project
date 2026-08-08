import { SystemStatusCard } from "@/components/SystemStatusCard";

export interface ChatToolInvocation {
  toolCallId: string;
  toolName: string;
  state: "call" | "result" | "error";
  result?: {
    service: string;
    status: string;
    uptime?: string;
    timestamp?: string;
  };
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system" | "data";
  content: string;
  toolInvocations?: ChatToolInvocation[];
}

export interface ChatMessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
}

export function ChatMessageList({
  messages,
  isLoading,
  error,
  onRetry,
}: ChatMessageListProps) {
  const isEmpty = messages.length === 0;

  return (
    <div className="mb-4 flex-1 space-y-4 overflow-y-auto pr-2">
      {isEmpty && !isLoading && (
        <div className="flex min-h-full items-center justify-center px-4 text-center">
          <p className="text-sm text-gray-500">No messages yet. Ask a question to get started.</p>
        </div>
      )}

      {messages.map((message) => (
        <article
          key={message.id}
          aria-label={message.role === "user" ? "Your message" : "Assistant message"}
          className={`flex flex-col ${message.role === "user" ? "items-end" : "items-start"}`}
        >
          <div
            className={`flex w-full ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              <p className="whitespace-pre-wrap text-sm">{message.content}</p>
            </div>
          </div>

          {message.toolInvocations?.map((toolInvocation) => (
            <div
              key={toolInvocation.toolCallId}
              className="my-2 w-full max-w-[80%] rounded-lg border bg-slate-900 p-4 text-white"
            >
              {toolInvocation.state === "call" && (
                <p role="status" aria-live="polite" className="animate-pulse text-sm text-yellow-400">
                  Calling tool {toolInvocation.toolName}...
                </p>
              )}

              {toolInvocation.state === "result" && toolInvocation.result && (
                <SystemStatusCard result={toolInvocation.result} />
              )}

              {toolInvocation.state === "error" && (
                <div
                  role="alert"
                  className="rounded border border-red-500 bg-red-950 p-3 text-sm text-red-300"
                >
                  Tool execution failed.
                </div>
              )}
            </div>
          ))}
        </article>
      ))}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          <p className="font-medium">Something went wrong</p>
          <p className="mt-1">
            {error.message || "Unable to reach the chat service. Please try again."}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 rounded bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      )}

      {isLoading && messages[messages.length - 1]?.role === "user" && (
        <div className="flex justify-start">
          <p role="status" aria-live="polite" className="animate-pulse rounded-lg bg-gray-100 p-3 text-sm text-gray-500">
            Thinking...
          </p>
        </div>
      )}
    </div>
  );
}
