import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { showcases } from '../content/works'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

/**
 * 「查看部分作品」弹窗。
 * 只在打开时挂载图片，关掉就卸载 —— 首屏不会为它付任何下载成本。
 */
export function WorkShowcase({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  const [activeId, setActiveId] = useState(showcases[0].id)
  const active = showcases.find((item) => item.id === activeId) ?? showcases[0]

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return
      const items = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (items.length === 0) return

      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [open, onClose])

  const select = (id: string) => {
    setActiveId(id)
    bodyRef.current?.scrollTo({ top: 0 })
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="work-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: EASE }}
        >
          <button
            type="button"
            className="work-modal-backdrop"
            aria-label="关闭"
            tabIndex={-1}
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            className="work-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="showcase-title"
            tabIndex={-1}
            initial={reduce ? false : { y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <div className="work-modal-head">
              <div className="min-w-0">
                <span className="label text-muted">{active.category}</span>
                <h2 id="showcase-title" className="mt-2 text-h3">
                  {active.title}
                  <span className="mt-1 block text-small text-muted">{active.subtitle}</span>
                </h2>
              </div>
              <button type="button" className="btn-ghost shrink-0" onClick={onClose}>
                关闭 ✕
              </button>
            </div>

            <div className="work-tabs" role="group" aria-label="切换作品">
              {showcases.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="work-tab label"
                  aria-pressed={item.id === active.id}
                  onClick={() => select(item.id)}
                >
                  {item.title}
                </button>
              ))}
            </div>

            <div ref={bodyRef} className="work-modal-body">
              <p className="text-small text-muted">{active.note}</p>

              <div key={active.id} className="work-gallery">
                {active.kind === 'compare'
                  ? active.slides.map((slide) => (
                      <figure key={slide.no}>
                        <figcaption className="label">{slide.no}</figcaption>
                        <div className="compare-body">
                          <img
                            src={slide.before}
                            alt={`第 ${slide.no} 页，原稿`}
                            loading="lazy"
                            width={720}
                            height={520}
                          />
                          <img
                            src={slide.after}
                            alt={`第 ${slide.no} 页，改后`}
                            loading="lazy"
                            width={720}
                            height={520}
                          />
                        </div>
                      </figure>
                    ))
                  : active.slides.map((slide) => (
                      <figure key={slide.no}>
                        <figcaption className="label">{slide.no}</figcaption>
                        <img
                          src={slide.src}
                          alt={`${active.title} 第 ${slide.no} 张`}
                          loading="lazy"
                          width={1600}
                          height={900}
                        />
                      </figure>
                    ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
