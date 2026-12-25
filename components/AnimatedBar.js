import __si from '../styles/si/components/AnimatedBar.module.css'
import { useEffect, useRef, useState } from 'react'

export default function AnimatedBar({ percent, color, duration = 1000, height = 4 }) {
  const ref = useRef(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setWidth(percent); obs.disconnect() }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [percent])

  return (
    <div className={__si.s3jHM8V} ref={ref} style={{ height: `${height}px` }}>
      <div className={__si.sxaNGxx} style={{ width: `${width}%`, background: color, transition: `width ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)` }} />
    </div>
  )
}
