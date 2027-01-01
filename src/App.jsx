import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { brand, services, steps, plans, chat, links } from './content'
import { UseCases, Faq, Flow } from './Sections'
import Footer from './Footer'
import Logo, { useEyes } from './Logo'
import Preloader from './Preloader'

gsap.registerPlugin(ScrollTrigger)
const wa = (msg) => `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(msg)}`

export default function App() {
  const root = useRef(null)
  const [form, setForm] = useState({ name: '', need: services[0].title, details: '' })
  const [menu, setMenu] = useState(false)
  const [ready, setReady] = useState(false)
  const [intro, setIntro] = useState(true)
  const [typing, setTyping] = useState(false)
  useEyes()
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  useEffect(() => {
    if (!ready) return
    document.title = `${brand.name}: websites, AI automation and WhatsApp systems`
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.line > span', { yPercent: 110, duration: 1, stagger: 0.12, ease: 'power4.out' })
      gsap.from('.phone', { y: 80, rotate: 8, opacity: 0, duration: 1.1, delay: 0.2, ease: 'back.out(1.4)' })
      gsap.to('.topbar', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
      gsap.from('.wordmark', { yPercent: 60, ease: 'none', scrollTrigger: { trigger: '.wordmark', start: 'top bottom', end: 'bottom bottom', scrub: true } })
      gsap.timeline({ repeat: -1, repeatDelay: 2.5, delay: 1 })
        .from('.msg', { scale: 0.6, opacity: 0, y: 20, stagger: 1.2, ease: 'back.out(2)' })
      gsap.to('.marquee', { xPercent: -50, duration: 20, ease: 'none', repeat: -1 })
      gsap.from('.progress', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 70%', end: 'bottom 60%', scrub: true } })
    })
    // Stacked service cards: pichla card thoda peeche jaata hai
    mm.add('(min-width: 768px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray('.card')
      cards.slice(0, -1).forEach((card, i) =>
        gsap.to(card, { scale: 0.92, rotate: i % 2 ? 2 : -2, ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 20%', scrub: true } }))
    })
    return () => mm.revert()
  }, [ready])

  const send = (e) => {
    e.preventDefault()
    window.open(wa(`Hi ${brand.name}, I am ${form.name}. I need: ${form.need}. ${form.details}`), '_blank', 'noopener')
  }

  return (
    <div ref={root}>
      {intro && <Preloader onReveal={() => setReady(true)} onDone={() => setIntro(false)} />}
      <div className="topbar fixed inset-x-0 top-0 z-[60] h-1.5 origin-left scale-x-0 bg-cobalt" />
      <header className="sticky top-0 z-50 px-4 pt-4">
        <nav className="box relative mx-auto flex max-w-6xl items-center justify-between !rounded-2xl bg-white px-4 py-3">
          <a href="#top"><Logo className="text-lg sm:text-2xl" /></a>
          <div className="hidden gap-7 font-medium lg:flex">
            {links.map(([l, h]) => <a key={l} href={h} className="hover:text-cobalt">{l}</a>)}
          </div>
          <div className="flex gap-2">
            <a href="#proposal" className="btn !px-4 !py-2 bg-lime">Get a proposal</a>
            <button className="btn !px-4 !py-2 bg-white lg:!hidden" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
          </div>
          {menu && (
            <div className="box absolute inset-x-0 top-full mt-3 flex flex-col bg-white p-3 lg:hidden">
              {links.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)} className="p-3 font-bold">{l}</a>)}
            </div>
          )}
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:min-h-[85vh] md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
              {['Your business,', 'replying while', 'you sleep.'].map((t) => (
                <span key={t} className="line block overflow-hidden pb-2"><span className="block">{t}</span></span>
              ))}
            </h1>
            <p className="mt-6 max-w-md text-lg">We build websites, AI automations and WhatsApp systems and run Meta ads, so you get more enquiries and miss fewer and take the busywork off your team.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#proposal" className="btn bg-cobalt text-white">Get a proposal</a>
              <a href="#services" className="btn bg-white">See what we build</a>
            </div>
          </div>
          <div className="phone box mx-auto w-full max-w-sm rotate-2 overflow-hidden !rounded-[2.5rem] bg-white">
            <div className="border-b-[2.5px] border-ink bg-lime px-6 py-4 font-bold">Your business on WhatsApp</div>
            <div className="flex min-h-[380px] flex-col gap-3 p-5">
              {chat.map(([side, text]) => (
                <p key={text} className={`msg max-w-[80%] rounded-2xl border-2 border-ink px-4 py-3 ${side === 'out' ? 'self-end bg-cobalt text-white' : 'self-start bg-paper'}`}>{text}</p>
              ))}
              <small className="mt-auto opacity-60">Example conversation</small>
            </div>
          </div>
        </section>

        <div className="-rotate-1 overflow-hidden border-y-[2.5px] border-ink bg-ink py-4 text-lime" aria-hidden="true">
          <div className="marquee flex w-max font-display text-3xl font-extrabold">
            {[0, 1].map((n) => <span key={n} className="whitespace-nowrap">{'Websites ✳ AI agents ✳ WhatsApp bots ✳ Meta ads ✳ Integrations ✳ '.repeat(2)}</span>)}
          </div>
        </div>

        <Flow />

        <section id="services" className="mx-auto max-w-5xl px-5 py-28">
          <h2 className="h2">What we build</h2>
          {services.map((s, i) => (
            <article key={s.title} className={`card box mb-10 grid gap-8 p-8 md:sticky md:min-h-[360px] md:grid-cols-2 md:p-12 ${s.color}`} style={{ top: 110 + i * 24 }}>
              <div>
                <h3 className="font-display text-4xl font-extrabold">{s.title}</h3>
                <p className="mt-4 text-lg">{s.text}</p>
              </div>
              <ul className="self-end">
                {s.items.map((x) => <li key={x} className="border-t-2 border-current py-3 font-bold">{x}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <UseCases />

        <section id="process" className="mx-auto max-w-3xl px-5 py-20">
          <h2 className="h2">How a project runs</h2>
          <ol className="steps relative pl-16">
            <span className="progress absolute bottom-0 left-4 top-0 w-2 origin-top rounded-full bg-cobalt" />
            {steps.map(([t, d], i) => (
              <li key={t} className="relative pb-14 last:pb-0">
                <span className="absolute -left-16 grid h-10 w-10 place-items-center rounded-full border-[2.5px] border-ink bg-lime font-bold">{i + 1}</span>
                <h3 className="font-display text-2xl font-extrabold">{t}</h3>
                <p className="mt-2 text-lg">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="packages" className="mx-auto max-w-6xl px-5 py-24">
          <h2 className="h2">Pick a starting point</h2>
          <div className="grid items-start gap-8 md:grid-cols-3">
            {plans.map((p, i) => (
              <div key={p.name} className={`box p-8 ${i === 1 ? 'bg-lime md:-translate-y-4' : 'bg-white'}`}>
                <h3 className="font-display text-3xl font-extrabold">{p.name}</h3>
                <p className="mt-1">{p.for}</p>
                <ul className="my-6">{p.items.map((x) => <li key={x} className="border-t-2 border-ink/20 py-3">{x}</li>)}</ul>
                <a className="btn bg-white" target="_blank" rel="noreferrer" href={wa(`Hi, I want a quote for the ${p.name} package.`)}>Ask for a quote</a>
              </div>
            ))}
          </div>
        </section>

        <Faq />

        <section id="proposal" className="mx-auto max-w-6xl px-5 py-20">
          <div className="box grid gap-10 bg-cobalt p-7 text-white md:grid-cols-2 md:p-14">
            <div>
              <div aria-hidden="true" className={`eyes mb-6 flex gap-2 text-8xl text-ink ${typing ? 'squint' : ''}`}><span className="eye"><span className="pupil" /></span><span className="eye"><span className="pupil" /></span></div>
              <h2 className="h2">Tell us what eats your time</h2>
              <p className="max-w-sm text-lg">Fill this in and it opens WhatsApp with your message ready to send.</p>
            </div>
            <form onFocus={(e) => setTyping(e.target.tagName !== 'BUTTON')} onBlur={() => setTyping(false)} onSubmit={send} className="space-y-4">
              <input required aria-label="Your name" placeholder="Your name" value={form.name} onChange={set('name')} className="field" />
              <select aria-label="What you need" value={form.need} onChange={set('need')} className="field">
                {services.map((s) => <option key={s.title}>{s.title}</option>)}
              </select>
              <textarea required rows="4" aria-label="About your business" placeholder="About your business and the problem" value={form.details} onChange={set('details')} className="field" />
              <button className="btn w-full bg-lime text-ink">Send on WhatsApp</button>
            </form>
          </div>
        </section>
      </main>

      <Footer wa={wa} />
    </div>
  )
}
