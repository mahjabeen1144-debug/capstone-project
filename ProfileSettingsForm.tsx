import { useState, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// ---------------------------------------------------------------------------
// Schema
// ---------------------------------------------------------------------------

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(80, "Full name must be under 80 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  bio: z
    .string()
    .trim()
    .max(280, "Bio must be under 280 characters")
    .optional()
    .or(z.literal("")),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;

// ---------------------------------------------------------------------------
// Reusable field wrapper (label + input/textarea + error message)
// ---------------------------------------------------------------------------

interface FieldWrapperProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => React.ReactNode;
}

function FieldWrapper({ label, htmlFor, error, hint, children }: FieldWrapperProps) {
  const errorId = `${htmlFor}-error`;
  const hintId = `${htmlFor}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      {children({
        id: htmlFor,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy,
      })}
      {hint && !error && (
        <p id={hintId} className="text-xs text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export interface ProfileSettingsFormProps {
  /** Called with validated form data on submit. Should resolve/reject a Promise. */
  onSubmitProfile: (data: ProfileFormValues) => Promise<void>;
  /** Optional initial values (e.g. loaded from the current user's profile). */
  defaultValues?: Partial<ProfileFormValues>;
}

export default function ProfileSettingsForm({
  onSubmitProfile,
  defaultValues,
}: ProfileSettingsFormProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const formTitleId = useId();

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: defaultValues?.fullName ?? "",
      email: defaultValues?.email ?? "",
      bio: defaultValues?.bio ?? "",
    },
    mode: "onBlur",
  });

  const bioValue = watch("bio") ?? "";

  const onSubmit = async (data: ProfileFormValues) => {
    setShowSuccess(false);
    try {
      await onSubmitProfile(data);
      setShowSuccess(true);
    } catch (err) {
      setError("root", {
        type: "manual",
        message:
          err instanceof Error
            ? err.message
            : "Something went wrong while saving your profile. Please try again.",
      });
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 id={formTitleId} className="mb-6 text-lg font-semibold text-slate-900">
        Profile settings
      </h2>

      {/* Toast-style success message */}
      {showSuccess && (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm font-medium text-green-800"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          Profile updated successfully.
        </div>
      )}

      {/* Form-level (root) error */}
      {errors.root?.message && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
        >
          {errors.root.message}
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        aria-labelledby={formTitleId}
        noValidate
        className="flex flex-col gap-5"
      >
        {/* Full name */}
        <FieldWrapper label="Full name" htmlFor="fullName" error={errors.fullName?.message}>
          {(a11yProps) => (
            <input
              type="text"
              autoComplete="name"
              className={inputClassName(Boolean(errors.fullName))}
              {...a11yProps}
              {...register("fullName")}
            />
          )}
        </FieldWrapper>

        {/* Email */}
        <FieldWrapper label="Email" htmlFor="email" error={errors.email?.message}>
          {(a11yProps) => (
            <input
              type="email"
              autoComplete="email"
              className={inputClassName(Boolean(errors.email))}
              {...a11yProps}
              {...register("email")}
            />
          )}
        </FieldWrapper>

        {/* Bio */}
        <FieldWrapper
          label="Bio"
          htmlFor="bio"
          error={errors.bio?.message}
          hint={`${bioValue.length}/280 characters`}
        >
          {(a11yProps) => (
            <textarea
              rows={4}
              className={`${inputClassName(Boolean(errors.bio))} resize-none`}
              {...a11yProps}
              {...register("bio")}
            />
          )}
        </FieldWrapper>

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {isSubmitting && (
            <svg
              aria-hidden="true"
              className="h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          )}
          {isSubmitting ? "Saving..." : "Save changes"}
        </button>
      </form>
    </div>
  );
}

function inputClassName(hasError: boolean) {
  return [
    "w-full rounded-lg border px-3 py-2 text-sm text-slate-900 shadow-sm transition-colors",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    hasError
      ? "border-red-400 focus-visible:outline-red-500"
      : "border-slate-300 focus-visible:outline-slate-900",
  ].join(" ");
}