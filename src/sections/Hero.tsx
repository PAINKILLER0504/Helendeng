import { Clock } from '../components/Clock'
import { site } from '../content/site'

export function Hero() {
  return (
    <section id="top" aria-label="首屏" className="hero-grid">
      <div className="cell-name">
        <h1 className="label text-muted">
          {site.nameZh} — {site.roleEn}
        </h1>

        <div className="flex min-h-0 flex-1 items-center justify-center">
          <Clock className="hero-clock" />
        </div>

        <div className="flex items-end justify-between gap-4 border-t-hair border-rule pt-4">
          <p className="text-h3">{site.movement}</p>
          <p className="label hidden sm:block">PORTFOLIO</p>
        </div>
      </div>

      <div className="cell-red">
        <span className="font-display text-h1 leading-none text-paper">01</span>
      </div>

      <div className="cell-yellow">
        <span className="label">
          {site.edition} — SELECTED
        </span>
      </div>

      <div className="cell-blank" aria-hidden="true" />

      <div className="cell-meta">
        <div className="flex flex-1 flex-col justify-center">
          <span className="label text-muted">PROFILE / 简介</span>
          <p className="mt-6 text-h3">{site.statement}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className="btn" href="#work">
            查看作品 →
          </a>
          <a className="btn-ghost" href={`mailto:${site.email}`}>
            邮件联系
          </a>
        </div>
      </div>

      <div className="cell-strip">
        <span className="label flex items-center gap-2">
          <span className="inline-block h-2 w-2 bg-accent" aria-hidden="true" />
          {site.status}
        </span>
        <span className="label hidden text-muted sm:block">SCROLL TO EXPLORE ↓</span>
      </div>

      <div className="cell-spine">
        <span className="label">{site.edition}</span>
      </div>
    </section>
  )
}
