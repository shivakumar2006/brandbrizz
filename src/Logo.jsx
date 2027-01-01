import { useEffect } from 'react'

// "i" ka dot ek aankh hai, "zz" hawa (breeze) me udte hain
export default function Logo({ className = '' }) {
  return (
    <span role="img" aria-label="BrandBrizz" className={`logo inline-flex whitespace-nowrap font-display font-extrabold leading-none ${className}`}>
      <span aria-hidden="true">BrandBr</span>
      <span aria-hidden="true" className="relative">
        ı
        <span className="eyes i-eye"><span className="eye"><span className="pupil" /></span></span>
      </span>
      <span aria-hidden="true" className="relative inline-flex">
        <span className="zed">z</span><span className="zed">z</span>
        <span className="wind"><i /><i /><i /></span>
      </span>
    </span>
  )
}

// Saari aankhein cursor (ya touch) ko dekhti hain
export function useEyes() {
  useEffect(() => {
    const look = (e) => {
      document.querySelectorAll('.eye').forEach((eye) => {
        const r = eye.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        const angle = Math.atan2(dy, dx)
        const d = Math.min(r.width * 0.2, Math.hypot(dx, dy) / 10)
        eye.firstChild.style.transform = `translate(${Math.cos(angle) * d}px, ${Math.sin(angle) * d}px)`
      })
    }
    window.addEventListener('pointermove', look)
    window.addEventListener('pointerdown', look)
    return () => {
      window.removeEventListener('pointermove', look)
      window.removeEventListener('pointerdown', look)
    }
  }, [])
}
