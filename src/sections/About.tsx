import { Reveal } from '../components/Reveal'
import { site } from '../content/site'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell border-t-hair border-rule py-section">
      <header className="mb-8 flex items-end justify-between gap-6 border-b-hair border-rule pb-4">
        <div className="flex items-end gap-4">
          <span className="label mb-4 text-accent">03</span>
          <h2 id="about-title" className="font-display text-h1">
            关于
          </h2>
        </div>
        <span className="label mb-4 hidden text-muted sm:block">THE PERSON</span>
      </header>

      <Reveal>
        <div className="about-grid">
          <div className="about-copy">
            <div>
              <span className="label text-muted">A NOTE / 设计理念</span>
              <h3 className="mt-5 font-display text-h2">{site.aboutTitle}</h3>
              <div className="mt-6 max-w-prose space-y-4">
                {site.aboutBody.map((paragraph) => (
                  <p key={paragraph} className="text-lead text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <span className="label text-muted">能力 / CAPABILITIES</span>
              <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {site.capabilities.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-center justify-between gap-4 border-t-hair border-rule py-3"
                  >
                    <span className="text-small">{item.zh}</span>
                    <span className="label text-muted">{item.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-art">
            <div className="art-figure art-b" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <p className="label mt-4 text-muted">DE STIJL / 1917—2026</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
