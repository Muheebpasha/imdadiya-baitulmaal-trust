import Link from "next/link";
import { Mail, MapPin, Phone, HeartHandshake } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { navItems, placeholderText, siteConfig } from "@/config/site";

async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function ContactLine({ icon, value, href }: { icon: React.ReactNode; value: string | null; href?: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 text-brand-300" aria-hidden="true">
        {icon}
      </span>
      {value ? (
        href ? (
          <a href={href} className="break-words hover:text-white hover:underline">
            {value}
          </a>
        ) : (
          <span className="break-words">{value}</span>
        )
      ) : (
        <span className="italic text-white/60">{placeholderText.notConfigured}</span>
      )}
    </li>
  );
}

export function Footer() {
  const { contact, social } = siteConfig;
  return (
    <footer className="bg-brand-900 text-white/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <BrandLogo size={56} className="h-14 w-14 rounded-full bg-white p-0.5" />
            <p className="font-display text-lg font-extrabold leading-tight text-white">{siteConfig.name}</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Supporting communities through compassion, generosity, and collective responsibility.
          </p>
          <p className="mt-3 text-sm font-semibold text-white">Reg No: {siteConfig.registrationNumber}</p>
          <Button href="/donate" variant="pay" size="sm" className="mt-5">
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            Donate Now
          </Button>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-base font-bold text-white">Quick Links</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/donate" className="inline-flex min-h-11 items-center hover:text-white hover:underline">
                Pay Now
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-base font-bold text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <ContactLine icon={<MapPin className="h-4 w-4" />} value={contact.address} />
            <ContactLine
              icon={<Phone className="h-4 w-4" />}
              value={contact.phone}
              href={contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : undefined}
            />
            <ContactLine
              icon={<Mail className="h-4 w-4" />}
              value={contact.email}
              href={contact.email ? `mailto:${contact.email}` : undefined}
            />
          </ul>
        </div>

        <div>
          <h2 className="text-base font-bold text-white">Follow Us</h2>
          {social.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2 text-sm">
              {social.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-4 py-1.5 transition-colors hover:bg-white hover:text-brand-800"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm italic text-white/60">Social profiles will appear here once configured.</p>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 pb-24 pt-5 text-center text-xs text-white/70 sm:px-6 sm:pb-20 lg:px-8">
          © <CurrentYear /> {siteConfig.name}. All rights reserved. Reg No: {siteConfig.registrationNumber}
        </p>
      </div>
    </footer>
  );
}
