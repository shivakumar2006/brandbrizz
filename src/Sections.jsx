import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usecases, faqs } from './content'

export function UseCases() {
  const names = Object.keys(usecases)
  const [active, setActive] = useState(names[0])
  const panel = useRef(null)
  const data = usecases[active]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => gsap.from('.swap', { y: 24, opacity: 0, stagger: 0.08, duration: 0.5, ease: 'back.out(1.6)' }), panel)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [active])

  return (
    <section id="usecases" className="mx-auto max-w-6xl px-5 py-24">
      <h2 className="h2">What changes for your business</h2>
      <div className="mb-8 flex flex-wrap gap-3">
        {names.map((n) => (
          <button key={n} aria-pressed={n === active} onClick={() => setActive(n)} className={`btn !py-2 ${n === active ? 'bg-ink text-lime' : 'bg-white'}`}>{n}</button>
        ))}
      </div>
      <div ref={panel} className="grid gap-6 md:grid-cols-[1fr_1fr_0.8fr]">
        <div className="swap box bg-white p-8"><h3 className="font-bold">Today</h3><p className="mt-3 font-display text-2xl font-semibold">{data.before}</p></div>
        <div className="swap box bg-lime p-8"><h3 className="font-bold">With the system</h3><p className="mt-3 font-display text-2xl font-semibold">{data.after}</p></div>
        <ul className="swap box bg-rose p-8">{data.build.map((b) => <li key={b} className="border-b-2 border-ink/30 py-3 font-bold last:border-0">{b}</li>)}</ul>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
      <h2 className="h2">Questions before you start</h2>
      {faqs.map(([q, a]) => (
        <details key={q} name="faq" onToggle={() => ScrollTrigger.refresh()} className="group mb-4 rounded-2xl border-[2.5px] border-ink bg-white shadow-small open:bg-lime">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-bold">
            {q}<span aria-hidden="true" className="text-3xl transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="px-5 pb-5">{a}</p>
        </details>
      ))}
    </section>
  )
}

const flow = [
  ['Ad', 'Someone sees your ad on Instagram or Facebook.', 'bg-rose'],
  ['Chat', 'They tap it and WhatsApp replies right away.', 'bg-lime'],
  ['Customer', 'They book or order, and your team gets the details.', 'bg-white'],
]

export function Flow() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-24">
      <h2 className="h2">From scroll to sale</h2>
      <div aria-hidden="true" className="relative mb-8 h-1.5 rounded-full bg-ink">
        <span className="travel absolute -top-[5px] h-4 w-4 rounded-full border-2 border-ink bg-cobalt" />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {flow.map(([t, d, c]) => (
          <div key={t} className={`box p-7 transition-transform hover:-translate-y-2 hover:-rotate-1 ${c}`}>
            <h3 className="font-display text-3xl font-extrabold">{t}</h3>
            <p className="mt-3 text-lg">{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
