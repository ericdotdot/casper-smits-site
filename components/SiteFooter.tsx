import Link from "next/link";
import { contact, isPlaceholder, person } from "@/data/profile";
import { Placeholder } from "@/components/Placeholder";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const mailReady = !isPlaceholder(contact.email);

  return (
    <footer className="border-t border-rule">
      <div className="wrap">
        <div className="flex flex-col gap-6 py-10 md:flex-row md:items-baseline md:justify-between">
          <div>
            <p className="font-display text-[0.9375rem] font-semibold tracking-[-0.01em]">
              {person.name}
            </p>
            <p className="mt-1 text-[0.875rem] text-ink-55">{person.title}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[0.875rem]">
              <li>
                <a
                  href={contact.linkedin}
                  className="link link-grow"
                  rel="noopener noreferrer me"
                  target="_blank"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                {mailReady ? (
                  <a href={`mailto:${contact.email}`} className="link link-grow">
                    Email
                  </a>
                ) : (
                  <Placeholder value={contact.email} />
                )}
              </li>
              <li>
                <Link href="/privacy" className="link link-grow">
                  Privacy
                </Link>
              </li>
              <li className="text-ink-55">© {year}</li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
