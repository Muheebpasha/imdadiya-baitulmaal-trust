"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CircleCheck, Info, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/config/site";
import {
  buildWhatsAppUrl,
  isMessageValid,
  quickReplies,
  welcomeMessage,
  type QuickReply,
  type WhatsAppNumberResult,
} from "@/lib/whatsapp";
import { WhatsAppMessageInput } from "./WhatsAppMessageInput";
import { WhatsAppQuickReplies } from "./WhatsAppQuickReplies";

interface WhatsAppChatPopupProps {
  id: string;
  number: WhatsAppNumberResult;
  message: string;
  onMessageChange: (message: string) => void;
  onClose: () => void;
}

/** Non-modal chat card. Escape or the close button closes it; the parent returns focus to the floating button. */
export function WhatsAppChatPopup({ id, number, message, onMessageChange, onClose }: WhatsAppChatPopupProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [configProblem, setConfigProblem] = useState(false);
  const [openedUrl, setOpenedUrl] = useState<string | null>(null);

  const selectedId = quickReplies.find((reply) => reply.message === message)?.id ?? null;

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function changeMessage(next: string) {
    onMessageChange(next);
    setError(null);
    setOpenedUrl(null);
  }

  function selectQuickReply(reply: QuickReply) {
    changeMessage(reply.message);
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.focus();
      const end = reply.message.length;
      textarea.setSelectionRange(end, end);
    }
  }

  function continueToWhatsApp() {
    setConfigProblem(false);
    setOpenedUrl(null);

    if (!isMessageValid(message)) {
      setError("Please type a message or choose one of the options above first.");
      textareaRef.current?.focus();
      return;
    }
    if (!number.ok) {
      setConfigProblem(true);
      return;
    }

    const url = buildWhatsAppUrl(number.number, message);
    window.open(url, "_blank", "noopener,noreferrer");
    // Opening WhatsApp is not the same as sending: the visitor still has to press Send there.
    setOpenedUrl(url);
  }

  return (
    <div
      id={id}
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      className="wa-popup animate-wa-pop flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl focus:outline-none"
    >
      <header className="flex shrink-0 items-center gap-2.5 bg-wa-700 px-3 py-3 text-white sm:gap-3 sm:px-4">
        <BrandLogo size={40} className="h-10 w-10 shrink-0 rounded-full bg-white p-0.5" />
        <div className="min-w-0 flex-1 leading-tight">
          <h2 id={`${id}-title`} className="font-display text-[0.9375rem] font-bold leading-snug sm:text-base">
            {siteConfig.name}
          </h2>
          <p className="text-sm text-white/90">How can we help you?</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-white px-4 py-4">
        <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-wa-50 px-4 py-3 text-[0.9375rem] leading-relaxed text-ink">
          <p className="font-semibold">{welcomeMessage.greeting}</p>
          <p className="mt-1">{welcomeMessage.lines[0]}</p>
          <p className="mt-3">{welcomeMessage.lines[1]}</p>
          <p>{welcomeMessage.lines[2]}</p>
        </div>

        <WhatsAppQuickReplies selectedId={selectedId} onSelect={selectQuickReply} />

        <div aria-live="polite" className="mt-4 space-y-3">
          {configProblem && (
            <p role="alert" className="flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-3 text-sm text-amber-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                WhatsApp chat isn&apos;t set up yet, so we can&apos;t open it right now. Please reach us through the{" "}
                <Link href="/contact-us" className="font-semibold underline underline-offset-2">
                  Contact Us page
                </Link>{" "}
                instead.
              </span>
            </p>
          )}
          {openedUrl && (
            <p className="flex items-start gap-2 rounded-xl bg-wa-50 px-3 py-3 text-sm text-ink">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-wa-700" aria-hidden="true" />
              <span>
                WhatsApp should now be open with your message ready. Press <strong>Send</strong> there to deliver it. It
                has <strong>not</strong> been sent yet. Nothing opened?{" "}
                <a
                  href={openedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-wa-700 underline underline-offset-2"
                >
                  Open WhatsApp
                </a>
                .
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-4 pb-4 pt-3">
        <WhatsAppMessageInput
          value={message}
          onChange={changeMessage}
          onSubmit={continueToWhatsApp}
          error={error}
          textareaRef={textareaRef}
        />
      </div>
    </div>
  );
}
