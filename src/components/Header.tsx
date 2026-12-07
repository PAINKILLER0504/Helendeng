import { BrandMark } from './BrandMark'
import { site } from '../content/site'

const nav = [
  { href: '#tools', zh: '工具' },
  { href: '#work', zh: '作品' },
  { href: '#about', zh: '关于' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-header border-b-hair border-rule bg-surface">
      <div className="shell flex h-header items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3" aria-label={`${site.nameZh} 首屏`}>
          <BrandMark className="h-6 w-6 shrink-0" />
          <span className="label">{site.brand}</span>
        </a>

        <nav aria-label="主导航" className="flex items-center gap-4 sm:gap-7">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="label link-rule py-2">
              {item.zh}
            </a>
          ))}
          <a
            href={`mailto:${site.email}`}
            className="label inline-flex items-center border-hair border-rule px-3 py-2 transition-colors duration-fast hover:bg-ink hover:text-paper"
          >
            联络
          </a>
        </nav>
      </div>
    </header>
  )
}
