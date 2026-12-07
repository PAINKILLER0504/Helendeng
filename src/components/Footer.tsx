import { site } from '../content/site'

export function Footer() {
  return (
    <footer className="border-t-hair border-rule">
      <div className="shell flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <span className="label">{site.builtWith}</span>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            className="label link-rule text-muted"
            href={site.icp.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.icp.text}
          </a>
          <a className="label link-rule" href="#top">
            回到顶部 ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
