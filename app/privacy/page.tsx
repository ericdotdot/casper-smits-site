import type { Metadata } from "next";
import Link from "next/link";
import { contact, isPlaceholder, person, site } from "@/data/profile";
import { Placeholder } from "@/components/Placeholder";

export const metadata: Metadata = {
  title: `Privacy | ${person.name}`,
  description: `How this website handles visitor data.`,
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

/**
 * An accurate description of what this site does, which is very little.
 * If analytics or a form backend is ever added, this page has to change with
 * it — see CONTENT-GUIDE.md.
 */
export default function PrivacyPage() {
  const mailReady = !isPlaceholder(contact.email);

  return (
    <main id="main" className="wrap py-20 md:py-28">
      <p className="label label-mark">Privacy</p>

      <h1 className="mt-6 max-w-[18ch] text-[clamp(1.75rem,1.1rem+2.4vw,2.5rem)]">
        What this site does with your <span className="accent">data.</span>
      </h1>

      <div className="measure-wide mt-10 space-y-6 text-[1.0625rem] text-ink-70">
        <p>
          This is a static personal website. It sets no cookies, runs no
          analytics, and embeds no third-party trackers. Fonts and images are
          served from the same domain as the page, so loading it does not
          announce your visit to anyone else.
        </p>
        <p>
          The contact form does not send anything to this site. When you press
          &ldquo;Open email draft&rdquo;, your browser hands the text you typed to
          your own email application. Nothing is transmitted or stored until you
          choose to send that message yourself.
        </p>
        <p>
          If you do email {person.name}, your message and address are kept only
          for as long as the conversation is useful, and are not shared or added
          to any list. To have that correspondence deleted, ask{" "}
          {mailReady ? (
            <a href={`mailto:${contact.email}`} className="link link-grow">
              by email
            </a>
          ) : (
            <Placeholder value={contact.email} />
          )}
          .
        </p>
        <p>
          The site is hosted on Vercel, which records standard server request
          logs for security and reliability. See Vercel&rsquo;s own privacy
          documentation for what that covers.
        </p>
      </div>

      <p className="mt-12 border-t border-rule pt-6 text-[0.875rem]">
        <Link href="/" className="link link-grow">
          Back to {site.title.split(" | ")[0]}
        </Link>
      </p>
    </main>
  );
}
