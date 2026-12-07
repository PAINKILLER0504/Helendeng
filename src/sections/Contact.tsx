import { site } from '../content/site'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="contact bg-ink text-paper">
      <span className="contact-spine" aria-hidden="true" />
      <div className="contact-inner shell py-section">
        <div className="flex items-start justify-between gap-4">
          <span className="label">04 / CONTACT</span>
          <span className="label flex items-center gap-2">
            <span className="inline-block h-2 w-2 bg-highlight" aria-hidden="true" />
            {site.status}
          </span>
        </div>

        <h2 id="contact-title" className="mt-12 whitespace-pre-line font-display text-h1">
          {site.contactTitle}
        </h2>

        <a
          href={`mailto:${site.email}`}
          className="mt-10 inline-block border-b-frame border-highlight text-h3 text-highlight transition-colors duration-fast hover:border-paper hover:text-paper md:text-h2"
        >
          {site.email}
        </a>

        <p className="mt-6 text-lead">{site.contactLine}</p>
      </div>
    </section>
  )
}
