import Logo from './Logo'
import { brand, services, links, socials } from './content'

const Col = ({ title, children }) => (
  <div><h3 className="mb-4 font-bold text-lime">{title}</h3><ul className="space-y-3 text-white/75">{children}</ul></div>
)

export default function Footer({ wa }) {
  const live = socials.filter(([, url]) => url)
  return (
    <footer className="mt-10 overflow-hidden rounded-t-[2.5rem] bg-ink text-white">
      <div className="mx-auto max-w-6xl px-6 pt-20">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/20 pb-12 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-4xl font-extrabold md:text-5xl">Have a task you repeat every day?</p>
          <a href={wa(`Hi ${brand.name}, I want to discuss a project.`)} target="_blank" rel="noreferrer" className="btn border-lime bg-lime text-ink">Chat on WhatsApp</a>
        </div>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <p><Logo className="text-3xl" /><span className="ml-2 font-bold">Digital Studio</span></p>
            <p className="mt-4 max-w-xs text-white/75">Websites, AI automations, WhatsApp systems and Meta ads for growing businesses.</p>
          </div>
          <Col title="Explore">{links.map(([l, h]) => <li key={l}><a href={h} className="hover:text-lime">{l}</a></li>)}</Col>
          <Col title="Services">{services.map((s) => <li key={s.title}><a href="#services" className="hover:text-lime">{s.title}</a></li>)}</Col>
          <Col title="Contact">
            <li><a href={`mailto:${brand.email}`} className="break-all hover:text-lime">{brand.email}</a></li>
            <li><a href="#proposal" className="hover:text-lime">Request a proposal</a></li>
            {live.map(([l, url]) => <li key={l}><a href={url} target="_blank" rel="noreferrer" className="hover:text-lime">{l}</a></li>)}
          </Col>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-white/20 py-6 text-sm text-white/65">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <a href="#top" className="hover:text-lime">Back to top</a>
        </div>
      </div>
      <p aria-hidden="true" className="wordmark select-none whitespace-nowrap text-center font-display text-[14vw] font-extrabold leading-none text-cobalt"><Logo className="text-[14vw]" /></p>
    </footer>
  )
}
