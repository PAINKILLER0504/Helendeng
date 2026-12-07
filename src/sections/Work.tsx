import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { WorkShowcase } from '../components/WorkShowcase'
import { site } from '../content/site'
import { works } from '../content/works'

function WorkEmpty({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="work-plate">
      <div className="work-copy">
        <span className="label text-muted">WORK IN PROGRESS</span>

        <div className="flex flex-1 flex-col justify-center">
          <h3 className="text-h2">作品整理中。</h3>
          <p className="mt-5 max-w-prose text-lead text-muted">
            {'2024—2026 的完整案例集正在整理：品牌识别、版式与视觉规范。需要现在就看，可以直接邮件索取 PDF。'}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn" data-showcase onClick={onOpen}>
            查看部分作品 →
          </button>
          <a className="btn-ghost" href={`mailto:${site.email}?subject=请发送作品集`}>
            邮件索取作品集
          </a>
        </div>
      </div>

      <div className="work-fig">
        <div className="art-figure art-a" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <p className="label mt-4 text-muted">PLATES PENDING</p>
      </div>
    </div>
  )
}

function WorkGrid() {
  return (
    <div className="grid gap-hair bg-ink p-hair sm:grid-cols-2">
      {works.map((work) => (
        <article key={work.id} className="bg-surface p-6">
          <div className="aspect-plate overflow-hidden bg-ink">
            {work.cover ? (
              <img src={work.cover} alt={`${work.title} 封面`} className="h-full w-full object-cover" loading="lazy" />
            ) : null}
          </div>
          <div className="mt-5 flex items-center justify-between">
            <span className="label text-muted">{work.category}</span>
            <span className="label text-muted">{work.year}</span>
          </div>
          <h3 className="mt-3 text-h3">{work.title}</h3>
          <p className="mt-2 text-small text-muted">{work.summary}</p>
          <p className="mt-5 border-t-hair border-rule pt-3 text-small">{work.result}</p>
        </article>
      ))}
    </div>
  )
}

export function Work() {
  const [showcaseOpen, setShowcaseOpen] = useState(false)

  return (
    <section id="work" aria-labelledby="work-title" className="shell py-section">
      <header className="mb-8 flex items-end justify-between gap-6 border-b-hair border-rule pb-4">
        <div className="flex items-end gap-4">
          <span className="label mb-4 text-accent">02</span>
          <h2 id="work-title" className="font-display text-h1">
            作品
          </h2>
        </div>
        <span className="label mb-4 hidden text-muted sm:block">SELECTED / 2024—2026</span>
      </header>

      <Reveal>
        {works.length === 0 ? <WorkEmpty onOpen={() => setShowcaseOpen(true)} /> : <WorkGrid />}
      </Reveal>

      <WorkShowcase open={showcaseOpen} onClose={() => setShowcaseOpen(false)} />
    </section>
  )
}
