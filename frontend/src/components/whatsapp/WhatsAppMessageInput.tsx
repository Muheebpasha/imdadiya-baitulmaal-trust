import { useId, type KeyboardEvent, type RefObject } from "react";
import { WHATSAPP_MAX_MESSAGE_LENGTH } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface WhatsAppMessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  error?: string | null;
  textareaRef?: RefObject<HTMLTextAreaElement | null>;
}

/** Editable message box plus the "Continue to WhatsApp" button. Enter adds a new line; Ctrl/Cmd+Enter continues. */
export function WhatsAppMessageInput({ value, onChange, onSubmit, error, textareaRef }: WhatsAppMessageInputProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      onSubmit();
    }
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="space-y-2"
    >
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        Your message
      </label>
      <textarea
        id={id}
        ref={textareaRef}
        value={value}
        rows={3}
        maxLength={WHATSAPP_MAX_MESSAGE_LENGTH}
        placeholder="Type your message here…"
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${hintId} ${errorId}` : hintId}
        className="block max-h-36 min-h-[3.5rem] w-full resize-none rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base text-ink shadow-sm [field-sizing:content] focus:border-wa-600 focus:outline-none focus:ring-4 focus:ring-wa-500/25 aria-[invalid=true]:border-red-600"
      />
      <p id={hintId} className="wa-hint text-xs text-ink-soft">
        Editable. Sent only after you press Send in WhatsApp.
      </p>
      <p id={errorId} role={error ? "alert" : undefined} className="text-sm font-medium text-red-700 empty:hidden">
        {error}
      </p>
      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-wa-700 px-5 py-3 text-base font-bold text-white shadow-card transition-colors hover:bg-wa-600 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wa-600"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Continue to WhatsApp
      </button>
    </form>
  );
}
