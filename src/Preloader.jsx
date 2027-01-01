import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Logo from './Logo'

export default function Preloader({ onReveal, onDone }) {
  const ref = useRef(null)
  const tl = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onReveal(); onDone(); return
    }
    document.body.style.overflow = 'hidden'
    const ctx = gsap.context(() => {
      const pupils = '.pupil'
      tl.current = gsap.timeline({ onComplete: onDone })
        .from('.intro-logo', { x: '-60vw', skewX: 25, opacity: 0, duration: 0.8, ease: 'power4.out' })
        .from('.eyes', { scaleY: 0.05, duration: 0.35, ease: 'back.out(3)' })
        .to(pupils, { x: '-0.12em', duration: 0.25 }, '+=0.2')
        .to(pupils, { x: '0.12em', duration: 0.35 }, '+=0.2')
        .to(pupils, { x: 0, duration: 0.25 }, '+=0.2')
        .to('.eyes', { scaleY: 0.08, duration: 0.1, yoyo: true, repeat: 1 })
        .from('.studio', { opacity: 0, y: 20, duration: 0.5 }, '<')
        .add(onReveal, '+=0.35')
        .to(ref.current, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '<')
    }, ref)
    return () => { ctx.revert(); document.body.style.overflow = '' }
  }, [])

  useEffect(() => () => { document.body.style.overflow = '' }, [])

  return (
    <div ref={ref} onClick={() => tl.current?.progress(1)} className="fixed inset-0 z-[100] flex flex-col items-center justify-center rounded-b-[2.5rem] bg-ink text-paper">
      <div className="intro-logo"><Logo className="text-[14vw] md:text-[8rem]" /></div>
      <p className="studio mt-4 text-xl tracking-[0.35em]">Digital Studio</p>
    </div>
  )
}
