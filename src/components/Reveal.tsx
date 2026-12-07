import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

/** 全站唯一的缓动曲线，与 tokens.css 的 --ease-out 保持一致 */
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

/** 滚动入场：位移只有 24px 一个值 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** 首屏标题的遮罩揭示：文字从线下方升起 */
export function MaskLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion()

  return (
    <span className="mask-line">
      <motion.span
        className="block"
        initial={reduce ? false : { y: '105%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.72, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}
