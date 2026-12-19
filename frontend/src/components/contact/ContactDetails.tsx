import { Mail, MapPin, Phone } from "lucide-react";
import { placeholderText, siteConfig } from "@/config/site";

interface RowProps {
  icon: React.ReactNode;
  label: string;
  value: string | null;
  href?: string;
}

function Row({ icon, label, value, href }: RowProps) {
  return (
    <li className="flex items-start gap-4">
      <span
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-brand-800">{label}</p>
        {value ? (
          href ? (
            <a
              href={href}
              className="break-words text-ink-soft underline-offset-4 hover:text-brand-700 hover:underline"
            >
              {value}
            </a>
          ) : (
            <p className="break-words text-ink-soft">{value}</p>
          )
        ) : (
          <p className="text-sm italic text-ink-soft/80">
            {placeholderText.notConfigured} <span className="not-italic">(trust to provide)</span>
          </p>
        )}
      </div>
    </li>
  );
}

/** Contact details driven entirely by siteConfig.contact; placeholders when unset. */
export function ContactDetails() {
  const { address, phone, email } = siteConfig.contact;
  return (
    <ul className="space-y-6">
      <Row icon={<MapPin className="h-5 w-5" />} label="Address" value={address} />
      <Row
        icon={<Phone className="h-5 w-5" />}
        label="Phone"
        value={phone}
        href={phone ? `tel:${phone.replace(/\s/g, "")}` : undefined}
      />
      <Row
        icon={<Mail className="h-5 w-5" />}
        label="Email"
        value={email}
        href={email ? `mailto:${email}` : undefined}
      />
    </ul>
  );
}
