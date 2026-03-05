import { useEffect, useRef } from 'react'

export default function Cursor() {
  const curRef  = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 })

  useEffect(() => {
    const cur  = curRef.current
    const ring = ringRef.current

    const onMove = e => {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
      cur.style.left = e.clientX + 'px'
      cur.style.top  = e.clientY + 'px'
    }

    const animate = () => {
      const p = pos.current
      p.rx += (p.mx - p.rx) * .1
      p.ry += (p.my - p.ry) * .1
      ring.style.left = p.rx + 'px'
      ring.style.top  = p.ry + 'px'
      requestAnimationFrame(animate)
    }
    animate()

    const onEnter = () => { cur.classList.add('cur--hover'); ring.classList.add('cur-ring--hover') }
    const onLeave = () => { cur.classList.remove('cur--hover'); ring.classList.remove('cur-ring--hover') }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    return () => document.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div ref={curRef}  className="cur" />
      <div ref={ringRef} className="cur-ring" />
    </>
  )
}
