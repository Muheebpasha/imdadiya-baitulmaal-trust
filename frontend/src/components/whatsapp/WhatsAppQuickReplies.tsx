import { cn } from "@/lib/utils";
import { quickReplies, type QuickReply } from "@/lib/whatsapp";

interface WhatsAppQuickRepliesProps {
  /** The id of the quick reply whose text is currently in the message box (if any). */
  selectedId: QuickReply["id"] | null;
  onSelect: (reply: QuickReply) => void;
}

/** Tappable starter messages. Choosing one fills the editable message box; nothing is sent. */
export function WhatsAppQuickReplies({ selectedId, onSelect }: WhatsAppQuickRepliesProps) {
  return (
    <section aria-labelledby="wa-quick-heading" className="mt-4">
      <h3 id="wa-quick-heading" className="sr-only">
        Quick options
      </h3>
      <ul className="flex flex-wrap gap-2">
        {quickReplies.map((reply) => {
          const selected = reply.id === selectedId;
          return (
            <li key={reply.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect(reply)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-full border px-3 py-2 text-left text-sm font-semibold transition-colors",
                  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-wa-600",
                  selected ? "border-wa-700 bg-wa-700 text-white" : "border-wa-600 bg-white text-wa-700 hover:bg-wa-50",
                )}
              >
                <span aria-hidden="true">{reply.emoji}</span>
                <span>{reply.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
