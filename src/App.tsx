import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Tools } from './sections/Tools'
import { Work } from './sections/Work'

export default function App() {
  // React 渲染晚于浏览器的锚点定位，直接打开 /#work 时要补一次滚动
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return
    document.querySelector(hash)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-overlay focus:border-hair focus:border-rule focus:bg-surface focus:px-4 focus:py-3 focus:text-label"
      >
        跳到主内容
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Tools />
        <Work />
        <About />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}
