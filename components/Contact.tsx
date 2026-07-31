import { contact, contactSection, isPlaceholder, person } from "@/data/profile";
import { ContactForm } from "@/components/ContactForm";
import { Placeholder } from "@/components/Placeholder";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";

export function Contact() {
  const mailReady = !isPlaceholder(contact.email);
  const cvReady = !isPlaceholder(contact.cvUrl);

  return (
    <Section id="contact" label="Contact">
      <Reveal>
        <SectionHeading
          id="contact"
          lead={contactSection.headingLead}
          accent={contactSection.headingAccent}
        />
        <p className="measure-wide mt-8 text-[1.0625rem] text-ink-70">
          {contactSection.lede}
        </p>
      </Reveal>

      <Reveal delay={80}>
        <dl className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-t border-rule pt-4">
            <dt className="label">Email</dt>
            <dd className="mt-2 text-[0.9375rem] break-words">
              {mailReady ? (
                <a href={`mailto:${contact.email}`} className="link link-grow">
                  {contact.email}
                </a>
              ) : (
                <Placeholder value={contact.email} />
              )}
            </dd>
          </div>

          <div className="border-t border-rule pt-4">
            <dt className="label">LinkedIn</dt>
            <dd className="mt-2 text-[0.9375rem]">
              <a
                href={contact.linkedin}
                className="link link-grow"
                rel="noopener noreferrer me"
                target="_blank"
              >
                {person.name} on LinkedIn
              </a>
            </dd>
          </div>

          <div className="border-t border-rule pt-4">
            <dt className="label">CV</dt>
            <dd className="mt-2 text-[0.9375rem]">
              {cvReady ? (
                <a href={contact.cvUrl} className="link link-grow" download>
                  Download the CV
                </a>
              ) : (
                <Placeholder value={contact.cvUrl} />
              )}
            </dd>
          </div>

          <div className="border-t border-rule pt-4">
            <dt className="label">{contact.phone ? "Phone" : "Location"}</dt>
            <dd className="mt-2 text-[0.9375rem]">
              {contact.phone ? (
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="link link-grow">
                  {contact.phone}
                </a>
              ) : (
                <Placeholder value={person.location} />
              )}
            </dd>
          </div>
        </dl>
      </Reveal>

      <Reveal delay={120}>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {mailReady ? (
            <a href={`mailto:${contact.email}`} className="btn btn-primary">
              Contact Casper
            </a>
          ) : (
            <span className="btn btn-primary" aria-disabled="true">
              Contact Casper
            </span>
          )}
          <a
            href={contact.linkedin}
            className="btn btn-secondary"
            rel="noopener noreferrer"
            target="_blank"
          >
            View LinkedIn
          </a>
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="mt-14 border-t border-rule pt-10">
          <h3 className="text-[1.125rem]">Or write from here</h3>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
