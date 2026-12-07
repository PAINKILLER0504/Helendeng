import { Reveal } from '../components/Reveal'
import { site } from '../content/site'
import { tools } from '../content/tools'

export function Tools() {
  return (
    <section id="tools" aria-labelledby="tools-title" className="shell py-section">
      <header className="mb-8 flex items-end justify-between gap-6 border-b-hair border-rule pb-4">
        <div className="flex items-end gap-4">
          <span className="label mb-4 text-accent">01</span>
          <h2 id="tools-title" className="font-display text-h1">
            工具
          </h2>
        </div>
        <span className="label mb-4 hidden text-muted sm:block">TOOLBOX / 15 SITES</span>
      </header>

      <Reveal>
        <ul className="tools-grid">
          {tools.map((tool) => (
            <li key={tool.url}>
              <a
                className="tools-cell group"
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="label mt-1 shrink-0 text-accent transition-colors duration-fast group-hover:text-highlight">
                  {tool.no}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-h3">{tool.name}</span>
                  <span className="mt-1 block text-small text-muted transition-colors duration-fast group-hover:text-paper">
                    {tool.desc}
                  </span>
                </span>
                <span className="label mt-1 shrink-0 opacity-40 transition-opacity duration-fast group-hover:opacity-100">
                  ↗
                </span>
              </a>
            </li>
          ))}

          {/* 凑满最后一格，也给清单留个入口 */}
          <li>
            <a className="tools-cell group" href={`mailto:${site.email}?subject=推荐一个工具`}>
              <span className="label mt-1 shrink-0 text-accent transition-colors duration-fast group-hover:text-highlight">
                ＋
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-h3">推荐一个</span>
                <span className="mt-1 block text-small text-muted transition-colors duration-fast group-hover:text-paper">
                  你常用、这里还没有的
                </span>
              </span>
              <span className="label mt-1 shrink-0 opacity-40 transition-opacity duration-fast group-hover:opacity-100">
                →
              </span>
            </a>
          </li>
        </ul>
      </Reveal>
    </section>
  )
}
