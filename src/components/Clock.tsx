import { useLocalTime } from '../lib/useLocalTime'

/**
 * 2022 年旧站的「蒙德里安时钟」，按原稿逐像素重画。
 *
 * 原稿不是四个色块拼起来的，而是「7 段 16 单位宽的黑线 + 4 个色块」：
 * 中间一条竖线向上伸到 82、左边那条竖线向下伸到 695，
 * 所以它整体是一个 410 × 614 的瘦高构图，不是正方形。
 *
 * 坐标全部取自原图（sketch 坐标：x 32–441，y 82–695），未做任何美化或重排。
 */
const CX = 196 // 指针轴心，原稿红点的位置
const CY = 292
const HOUR = 50
const MINUTE = 125
const SECOND = 135

export function Clock({ className }: { className?: string }) {
  const now = useLocalTime()
  const h = now?.getHours() ?? 0
  const m = now?.getMinutes() ?? 0
  const s = now?.getSeconds() ?? 0

  const hour = (h % 12) * 30 + m * 0.5
  const minute = m * 6 + s * 0.1
  const second = s * 6

  const time = now
    ? now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })
    : ''

  return (
    <svg
      viewBox="32 82 410 614"
      className={className}
      role="img"
      aria-label={time ? `蒙德里安时钟，当前时间 ${time}` : '蒙德里安时钟'}
    >
      <g fill="var(--ink)">
        <rect x="32" y="240" width="16" height="336" />
        <rect x="92" y="166" width="16" height="530" />
        <rect x="256" y="82" width="16" height="494" />
        <rect x="426" y="166" width="16" height="90" />
        <rect x="92" y="166" width="350" height="16" />
        <rect x="32" y="240" width="410" height="16" />
        <rect x="32" y="560" width="240" height="16" />
      </g>

      <rect x="48" y="256" width="44" height="304" fill="var(--accent-alt)" />
      <rect x="108" y="182" width="148" height="58" fill="var(--surface)" />
      <rect x="272" y="182" width="154" height="58" fill="var(--accent)" />
      <rect x="108" y="256" width="148" height="304" fill="var(--highlight)" />

      <g transform={`rotate(${hour} ${CX} ${CY})`}>
        <line
          x1={CX}
          y1={CY}
          x2={CX}
          y2={CY - HOUR}
          stroke="var(--ink)"
          strokeWidth="11"
          strokeLinecap="round"
        />
      </g>
      <g transform={`rotate(${minute} ${CX} ${CY})`}>
        <line
          x1={CX}
          y1={CY}
          x2={CX}
          y2={CY - MINUTE}
          stroke="var(--ink)"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>
      <g transform={`rotate(${second} ${CX} ${CY})`}>
        <line
          x1={CX}
          y1={CY}
          x2={CX}
          y2={CY - SECOND}
          stroke="var(--accent)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>

      <circle cx={CX} cy={CY} r="10" fill="var(--surface)" />
      <circle cx={CX} cy={CY} r="8.5" fill="none" stroke="var(--ink)" strokeWidth="3" />
      <circle cx={CX} cy={CY} r="4.5" fill="var(--accent)" />
    </svg>
  )
}
