import { useEffect, useRef, useState } from 'react'

const links = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
]

/** Menú fijo que marca la sección visible con un indicador que se desliza. */
export function Nav() {
  const [active, setActive] = useState('inicio')
  const nav = useRef<HTMLElement>(null)
  const [mark, setMark] = useState({ left: 0, width: 0 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const { id } of links) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = nav.current
    if (!el) return
    const measure = () => {
      const link = el.querySelector<HTMLElement>('[aria-current]')
      if (link) setMark({ left: link.offsetLeft, width: link.offsetWidth })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    measure()
    return () => observer.disconnect()
  }, [active])

  return (
    <nav className="nav" aria-label="Principal" ref={nav}>
      <span className="mark" style={{ width: mark.width, transform: `translateX(${mark.left}px)` }} />
      {links.map((l) => (
        <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  )
}
