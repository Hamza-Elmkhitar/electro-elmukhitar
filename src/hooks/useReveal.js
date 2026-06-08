import { useEffect, useRef } from 'react'

export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible')
            }, i * 80)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    const els = document.querySelectorAll('.reveal:not(.visible)')
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  })
}

export function useCounters() {
  const triggered = useRef(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true
          document.querySelectorAll('.counter').forEach((el) => {
            const target = +el.dataset.target
            let current = 0
            const step = target / 60
            const timer = setInterval(() => {
              current += step
              if (current >= target) {
                el.textContent = '+' + target.toLocaleString()
                clearInterval(timer)
              } else {
                el.textContent = '+' + Math.floor(current).toLocaleString()
              }
            }, 25)
          })
        }
      },
      { threshold: 0.3 }
    )
    const el = document.getElementById('why-us')
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])
}
