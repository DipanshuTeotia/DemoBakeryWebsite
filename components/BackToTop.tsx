"use client"

import {useEffect, useRef, useState} from "react"

export default function BackToTop() {
  const [visible, setVisible] = useState(false)
  const frame = useRef(0)

  useEffect(() => {
    const update = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight
      setVisible(distance > 0 && window.scrollY > distance * 0.25)
    }
    const cancel = () => cancelAnimationFrame(frame.current)
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    window.addEventListener("scroll", update, {passive: true})
    window.addEventListener("resize", update)
    window.addEventListener("wheel", cancel, {passive: true})
    window.addEventListener("touchstart", cancel, {passive: true})
    window.addEventListener("keydown", cancel)
    update()
    return () => {
      cancel()
      observer.disconnect()
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      window.removeEventListener("wheel", cancel)
      window.removeEventListener("touchstart", cancel)
      window.removeEventListener("keydown", cancel)
    }
  }, [])

  const scrollToTop = () => {
    cancelAnimationFrame(frame.current)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({top: 0, behavior: "instant"})
      return
    }
    const origin = window.scrollY
    const start = performance.now()
    const step = (now: number) => {
      const progress = Math.min((now - start) / 450, 1)
      window.scrollTo({top: origin * (1 - progress) ** 3, behavior: "instant"})
      if (progress < 1) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }

  return (
    <button type="button" className="back-to-top" data-visible={visible}
      aria-label="Back to top" title="Back to top" tabIndex={visible ? 0 : -1}
      aria-hidden={!visible} onClick={scrollToTop}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m6 11 6-6 6 6M12 5v14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  )
}
