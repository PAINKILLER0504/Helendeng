/**
 * 页眉标记。
 * 几何与 public/favicon.svg 完全一致（同一套 32×32 坐标），
 * 区别只是这里用 CSS 变量取色，favicon 必须写死十六进制。
 * 改形状时两边要一起改。
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" fill="var(--ink)" />
      <rect x="2" y="2" width="16" height="16" fill="var(--red)" />
      <rect x="20" y="2" width="10" height="10" fill="var(--paper)" />
      <rect x="20" y="14" width="10" height="4" fill="var(--yellow)" />
      <rect x="2" y="20" width="28" height="10" fill="var(--blue)" />
    </svg>
  )
}
