import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChatMessageList } from "@/components/ChatMessageList";

describe("ChatMessageList", () => {
  it("shows the empty state when there are no messages", () => {
    render(
      <ChatMessageList messages={[]} isLoading={false} error={null} onRetry={vi.fn()} />
    );

    expect(screen.getByText(/no messages yet/i)).toBeInTheDocument();
  });

  it("shows a pending thinking state while waiting for a response", () => {
    render(
      <ChatMessageList
        messages={[{ id: "1", role: "user", content: "What is the system status?" }]}
        isLoading={true}
        error={null}
        onRetry={vi.fn()}
      />
    );

    expect(screen.getByRole("status", { name: /thinking/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/your message/i)).toHaveTextContent("What is the system status?");
  });

  it("shows a pending tool invocation while the tool is running", () => {
    render(
      <ChatMessageList
        messages={[
          {
            id: "1",
            role: "assistant",
            content: "Checking now.",
            toolInvocations: [
              {
                toolCallId: "tool-1",
                toolName: "getSystemStatus",
                state: "call",
              },
            ],
          },
        ]}
        isLoading={true}
        error={null}
        onRetry={vi.fn()}
      />
    );

    expect(
      screen.getByRole("status", { name: /calling tool getsystemstatus/i })
    ).toBeInTheDocument();
  });

  it("renders a streaming assistant message while loading", () => {
    render(
      <ChatMessageList
        messages={[
          { id: "1", role: "user", content: "Hello" },
          { id: "2", role: "assistant", content: "Hello wor" },
        ]}
        isLoading={true}
        error={null}
        onRetry={vi.fn()}
      />
    );

    expect(screen.getByLabelText(/assistant message/i)).toHaveTextContent("Hello wor");
  });

  it("shows a network error alert with a retry action", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();

    render(
      <ChatMessageList
        messages={[{ id: "1", role: "user", content: "Hello" }]}
        isLoading={false}
        error={new Error("Network request failed")}
        onRetry={onRetry}
      />
    );

    expect(screen.getByRole("alert")).toHaveTextContent(/network request failed/i);
    await user.click(screen.getByRole("button", { name: /retry/i }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("shows a tool execution error state", () => {
    render(
      <ChatMessageList
        messages={[
          {
            id: "1",
            role: "assistant",
            content: "I tried to check status.",
            toolInvocations: [
              {
                toolCallId: "tool-1",
                toolName: "getSystemStatus",
                state: "error",
              },
            ],
          },
        ]}
        isLoading={false}
        error={null}
        onRetry={vi.fn()}
      />
    );

    expect(screen.getByRole("alert")).toHaveTextContent(/tool execution failed/i);
  });
});
