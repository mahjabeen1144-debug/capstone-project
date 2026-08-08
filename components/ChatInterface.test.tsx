import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ChatInterface from "@/components/ChatInterface";

const mockHandleSubmit = vi.fn((event) => event.preventDefault());
const mockReload = vi.fn();
const mockStop = vi.fn();

vi.mock("@ai-sdk/react", () => ({
  useChat: vi.fn(),
}));

import { useChat } from "@ai-sdk/react";

const mockedUseChat = vi.mocked(useChat);

function mockChatState(overrides: Partial<ReturnType<typeof useChat>> = {}) {
  mockedUseChat.mockReturnValue({
    messages: [],
    input: "",
    handleInputChange: vi.fn(),
    handleSubmit: mockHandleSubmit,
    isLoading: false,
    stop: mockStop,
    error: undefined,
    reload: mockReload,
    append: vi.fn(),
    setMessages: vi.fn(),
    setInput: vi.fn(),
    id: "test-chat",
    data: undefined,
    setData: vi.fn(),
    status: "ready",
    addToolResult: vi.fn(),
    ...overrides,
  } as ReturnType<typeof useChat>);
}

describe("ChatInterface", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Real API calls are blocked in unit tests"))
    );
  });

  it("uses the mocked chat hook instead of calling the real API route", () => {
    mockChatState();

    render(<ChatInterface />);

    expect(mockedUseChat).toHaveBeenCalled();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("submits a message through the accessible message field", async () => {
    const user = userEvent.setup();
    const handleInputChange = vi.fn();

    mockChatState({
      input: "Hello there",
      handleInputChange,
    });

    render(<ChatInterface />);

    expect(screen.getByLabelText(/^message$/i)).toHaveValue("Hello there");
    await user.click(screen.getByRole("button", { name: /send/i }));
    expect(mockHandleSubmit).toHaveBeenCalled();
  });

  it("shows the retry control from the mocked error state", async () => {
    const user = userEvent.setup();

    mockChatState({
      messages: [{ id: "1", role: "user", content: "Hello" }],
      error: new Error("Service unavailable"),
    });

    render(<ChatInterface />);

    expect(screen.getByRole("alert")).toHaveTextContent(/service unavailable/i);
    await user.click(screen.getByRole("button", { name: /retry/i }));
    expect(mockReload).toHaveBeenCalledOnce();
  });
});
