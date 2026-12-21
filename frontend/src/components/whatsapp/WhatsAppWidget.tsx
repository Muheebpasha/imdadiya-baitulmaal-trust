"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { WhatsAppNumberResult } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const loadPopup = () => import("./WhatsAppChatPopup").then((m) => m.WhatsAppChatPopup);
// The chat card is only needed after a click, so its code is requested separately from the page bundle.
const WhatsAppChatPopup = dynamic(loadPopup, { ssr: false });

const LABEL = "Chat with us on WhatsApp";

interface WhatsAppWidgetProps {
  /** Overrides the configured number (used by tests). Defaults to NEXT_PUBLIC_WHATSAPP_NUMBER. */
  number?: WhatsAppNumberResult;
}

/** Floating WhatsApp button + chat popup. Rendered once in the root layout so it appears on every public page. */
export function WhatsAppWidget({ number = siteConfig.whatsapp.number }: WhatsAppWidgetProps) {
  const pathname = usePathname();
  // Open only for the route it was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [message, setMessage] = useState("");
  const [fieldFocused, setFieldFocused] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupId = useId();

  // On small screens, tuck the button away while the visitor types in a page form so it never covers the field.
  useEffect(() => {
    const isSmall = () => typeof window.matchMedia === "function" && window.matchMedia("(max-width: 1023px)").matches;
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;
      const isField = target instanceof HTMLElement && target.matches("input, textarea, select");
      setFieldFocused(isSmall() && isField && !target.closest("[data-whatsapp-widget]"));
    };
    const onFocusOut = () => setFieldFocused(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  function close() {
    setOpenOn(null);
    triggerRef.current?.focus();
  }

  return (
    <div data-whatsapp-widget>
      {open && (
        <WhatsAppChatPopup
          id={popupId}
          number={number}
          message={message}
          onMessageChange={setMessage}
          onClose={close}
        />
      )}

      <div
        hidden={fieldFocused && !open}
        className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-sm font-medium text-white opacity-0 shadow-card transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 lg:block"
          >
            {LABEL}
          </span>
        )}
        <button
          ref={triggerRef}
          type="button"
          aria-label={open ? "Close chat" : LABEL}
          title={LABEL}
          aria-expanded={open}
          aria-controls={open ? popupId : undefined}
          aria-haspopup="dialog"
          onPointerEnter={() => void loadPopup()}
          onFocus={() => void loadPopup()}
          onClick={() => setOpenOn(open ? null : pathname)}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-wa-600 text-white shadow-lg ring-1 ring-black/5 transition-all duration-200 hover:scale-105 hover:bg-wa-700 hover:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wa-700 active:scale-95"
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <WhatsAppIcon className="h-7 w-7" />}
        </button>
      </div>
    </div>
  );
}
