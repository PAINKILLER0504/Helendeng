import type { Config } from 'tailwindcss'

/**
 * 设计规范（唯一来源）
 * 颜色、字号、线宽、圆角、缓动都在这里映射成工具类。
 * 组件里只允许用这里的语义类名，禁止任意值（scripts/check-design.mjs 会检查）。
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // 替换而非扩展：没注册的颜色不能出现，天然挡掉 #fff 这类硬编码
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      paper: 'var(--paper)',
      ink: 'var(--ink)',
      red: 'var(--red)',
      blue: 'var(--blue)',
      yellow: 'var(--yellow)',
      grey: 'var(--grey)',
      surface: 'var(--surface)',
      inverse: 'var(--surface-inverse)',
      text: 'var(--text)',
      muted: 'var(--text-muted)',
      accent: 'var(--accent)',
      'accent-alt': 'var(--accent-alt)',
      highlight: 'var(--highlight)',
      rule: 'var(--rule)',
      focus: 'var(--focus)',
    },
    fontFamily: {
      display: ['Archivo', 'Helvetica Neue', 'Arial', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      body: ['Archivo', 'Helvetica Neue', 'Arial', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
    },
    fontSize: {
      display: ['clamp(62px, 9.4vw, 164px)', { lineHeight: '0.86', letterSpacing: '-0.045em', fontWeight: '800' }],
      h1: ['clamp(38px, 5.8vw, 92px)', { lineHeight: '0.94', letterSpacing: '-0.04em', fontWeight: '800' }],
      h2: ['clamp(28px, 3.4vw, 52px)', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '700' }],
      h3: ['clamp(20px, 1.7vw, 26px)', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
      lead: ['clamp(16px, 1.15vw, 19px)', { lineHeight: '1.7' }],
      body: ['16px', { lineHeight: '1.75' }],
      small: ['14px', { lineHeight: '1.65' }],
      label: ['11px', { lineHeight: '1.2', letterSpacing: '0.16em', fontWeight: '700' }],
    },
    // 只保留 2px 与 6/8px 两档线宽
    borderWidth: {
      DEFAULT: '2px',
      hair: '2px',
      frame: 'var(--line-frame)',
    },
    // 圆角恒为 0：删掉整条比例尺，rounded-lg 这类类名直接不存在
    borderRadius: {
      none: '0px',
    },
    boxShadow: {
      block: '12px 12px 0 var(--ink)',
    },
    transitionDuration: {
      fast: '120ms',
      base: '240ms',
      reveal: '480ms',
    },
    extend: {
      spacing: {
        page: 'var(--page-pad)',
        section: 'var(--section-gap)',
        grid: 'var(--grid-gap)',
        hair: '2px',
        frame: 'var(--line-frame)',
        header: 'var(--header-h)',
      },
      aspectRatio: {
        plate: '4 / 3',
        portrait: '3 / 4',
      },
      maxWidth: {
        content: 'var(--content-max)',
      },
      transitionTimingFunction: {
        out: 'var(--ease-out)',
        inout: 'var(--ease-inout)',
      },
      zIndex: {
        header: '50',
        overlay: '80',
      },
      screens: {
        sm: '640px',
        md: '1024px',
        lg: '1440px',
      },
    },
  },
  plugins: [],
}

export default config
