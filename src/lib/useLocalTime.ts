import { useEffect, useState } from 'react'

/** 每秒刷新一次的本地时间（首屏时钟与页脚共用） */
export function useLocalTime() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return now
}
