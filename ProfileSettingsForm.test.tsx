import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProfileSettingsForm, { profileSchema } from "./ProfileSettingsForm";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function renderForm(onSubmitProfile = vi.fn().mockResolvedValue(undefined)) {
  render(<ProfileSettingsForm onSubmitProfile={onSubmitProfile} />);
  return {
    onSubmitProfile,
    fullName: screen.getByLabelText(/full name/i),
    email: screen.getByLabelText(/email/i),
    bio: screen.getByLabelText(/bio/i),
    submitButton: screen.getByRole("button", { name: /save changes/i }),
  };
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  const fields = renderForm();
  await user.type(fields.fullName, "Ada Lovelace");
  await user.type(fields.email, "ada@example.com");
  await user.type(fields.bio, "I write algorithms.");
  return fields;
}

// ---------------------------------------------------------------------------
// Schema-level tests
// ---------------------------------------------------------------------------

describe("profileSchema", () => {
  it("accepts valid data", () => {
    const result = profileSchema.safeParse({
      fullName: "Ada Lovelace",
      email: "ada@example.com",
      bio: "Mathematician and writer.",
    });
    expect(result.success).toBe(true);
  });

  it("allows an empty bio", () => {
    const result = profileSchema.safeParse({
      fullName: "Ada Lovelace",
      email: "ada@example.com",
      bio: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects a full name that is too short", () => {
    const result = profileSchema.safeParse({
      fullName: "A",
      email: "ada@example.com",
      bio: "",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/at least 2 characters/i);
    }
  });

  it("rejects an invalid email address", () => {
    const result = profileSchema.safeParse({
      fullName: "Ada Lovelace",
      email: "not-an-email",
      bio: "",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/valid email/i);
    }
  });

  it("rejects a bio longer than 280 characters", () => {
    const result = profileSchema.safeParse({
      fullName: "Ada Lovelace",
      email: "ada@example.com",
      bio: "x".repeat(281),
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/under 280 characters/i);
    }
  });
});

// ---------------------------------------------------------------------------
// Component tests
// ---------------------------------------------------------------------------

describe("ProfileSettingsForm", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders all fields with accessible labels", () => {
    renderForm();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/bio/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /save changes/i })).toBeInTheDocument();
  });

  it("shows validation errors when submitting an empty form", async () => {
    const user = userEvent.setup();
    const { submitButton, onSubmitProfile } = renderForm();

    await user.click(submitButton);

    expect(await screen.findByRole("alert", { name: "" })).toBeInTheDocument();
    expect(await screen.findByText(/at least 2 characters/i)).toBeInTheDocument();
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
    expect(onSubmitProfile).not.toHaveBeenCalled();
  });

  it("shows an error for an invalid email without submitting", async () => {
    const user = userEvent.setup();
    const { fullName, email, submitButton, onSubmitProfile } = renderForm();

    await user.type(fullName, "Ada Lovelace");
    await user.type(email, "not-an-email");
    await user.click(submitButton);

    expect(await screen.findByText(/valid email/i)).toBeInTheDocument();
    expect(onSubmitProfile).not.toHaveBeenCalled();
  });

  it("marks invalid inputs with aria-invalid and links the error message", async () => {
    const user = userEvent.setup();
    const { email, submitButton } = renderForm();

    await user.click(submitButton);

    await waitFor(() => {
      expect(email).toHaveAttribute("aria-invalid", "true");
    });
    const describedBy = email.getAttribute("aria-describedby");
    expect(describedBy).toContain("email-error");
  });

  it("calls onSubmitProfile with the correct data on valid submission", async () => {
    const user = userEvent.setup();
    const onSubmitProfile = vi.fn().mockResolvedValue(undefined);
    render(<ProfileSettingsForm onSubmitProfile={onSubmitProfile} />);

    await user.type(screen.getByLabelText(/full name/i), "Ada Lovelace");
    await user.type(screen.getByLabelText(/email/i), "ada@example.com");
    await user.type(screen.getByLabelText(/bio/i), "I write algorithms.");
    await user.click(screen.getByRole("button", { name: /save changes/i }));

    await waitFor(() => {
      expect(onSubmitProfile).toHaveBeenCalledWith({
        fullName: "Ada Lovelace",
        email: "ada@example.com",
        bio: "I write algorithms.",
      });
    });
  });

  it("shows a loading state while submitting and disables the button", async () => {
    const user = userEvent.setup();
    let resolveSubmit: () => void = () => {};
    const onSubmitProfile = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve;
        })
    );
    render(<ProfileSettingsForm onSubmitProfile={onSubmitProfile} />);

    await user.type(screen.getByLabelText(/full name/i), "Ada Lovelace");
    await user.type(screen.getByLabelText(/email/i), "ada@example.com");

    const submitButton = screen.getByRole("button", { name: /save changes/i });
    await user.click(submitButton);

    expect(await screen.findByRole("button", { name: /saving/i })).toBeDisabled();

    resolveSubmit();
    await waitFor(() => {
      expect(screen.getByRole("button", { name: /save changes/i })).not.toBeDisabled();
    });
  });

  it("shows a success toast after a successful submission", async () => {
    const user = userEvent.setup();
    const onSubmitProfile = vi.fn().mockResolvedValue(undefined);
    render(<ProfileSettingsForm onSubmitProfile={onSubmitProfile} />);

    await user.type(screen.getByLabelText(/full name/i), "Ada Lovelace");
    await user.type(screen.getByLabelText(/email/i), "ada@example.com");
    await user.click(screen.getByRole("button", { name: /save changes/i }));

    expect(await screen.findByRole("status")).toHaveTextContent(/updated successfully/i);
  });

  it("shows a root error message when submission fails", async () => {
    const user = userEvent.setup();
    const onSubmitProfile = vi.fn().mockRejectedValue(new Error("Network error"));
    render(<ProfileSettingsForm onSubmitProfile={onSubmitProfile} />);

    await user.type(screen.getByLabelText(/full name/i), "Ada Lovelace");
    await user.type(screen.getByLabelText(/email/i), "ada@example.com");
    await user.click(screen.getByRole("button", { name: /save changes/i }));

    expect(await screen.findByText(/network error/i)).toBeInTheDocument();
  });

  it("clears the full name error once a valid value is entered and resubmitted", async () => {
    const user = userEvent.setup();
    const onSubmitProfile = vi.fn().mockResolvedValue(undefined);
    render(<ProfileSettingsForm onSubmitProfile={onSubmitProfile} />);

    const submitButton = screen.getByRole("button", { name: /save changes/i });
    await user.click(submitButton);
    expect(await screen.findByText(/at least 2 characters/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/full name/i), "Ada Lovelace");
    await user.type(screen.getByLabelText(/email/i), "ada@example.com");
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.queryByText(/at least 2 characters/i)).not.toBeInTheDocument();
    });
  });
});