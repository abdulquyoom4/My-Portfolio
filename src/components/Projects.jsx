import { useCallback, useEffect, useRef, useState } from 'react'

const projects = [
  {
    id: 1,
    tag: 'MERN Stack',
    name: 'E-Commerce Platform',
    desc: 'Full-stack e-commerce platform for a sweets shop. Secure auth, product management, and order processing.',
    techs: ['React', 'Node.js', 'MongoDB', 'Tailwind v4'],
    github: 'https://github.com/abdulquyoom4/E-Commerce-Store-MERN',
    demo: 'https://Sanabalsweets.vercel.app',
  },
  {
    id: 2,
    tag: 'React & TailwindCSS',
    name: 'Landing Page',
    desc: 'Responsive Landing page for my client. Clean design and mobile-friendly layout.',
    techs: ['React', 'TailwindCSS v4'],
    github: 'https://github.com/abdulquyoom4',
    demo: 'https://hassnat-portfolio.vercel.app/',
  },
  {
    id: 3,
    tag: 'Flutter & Firebase',
    name: 'UOG Guide App',
    desc: 'Flutter app for University of Gujrat students. Provides campus info, events, and resources.',
    techs: ['Flutter', 'Firebase'],
    github: 'https://github.com/abdulquyoom4',
    demo: 'https://uogguide.app/',
  },
]

const ProjectCard = ({ project, index }) => (
  <article
    data-slide
    className="group relative snap-start shrink-0 basis-full md:basis-[calc(50%-12px)] bg-card border border-border rounded-2xl overflow-hidden flex flex-col transition-colors duration-300 hover:border-accent/50"
  >
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />

    <div className="p-6 md:p-8 flex-1 relative">
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono text-[10px] text-accent2 bg-accent2/10 border border-accent2/20 rounded-full px-3 py-1">
          {project.tag}
        </span>
        <span className="font-mono text-xs text-muted">
          {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
        {project.name}
      </h3>
      <p className="text-sm text-muted leading-relaxed">{project.desc}</p>
    </div>

    <div className="px-6 md:px-8 py-4 border-t border-border flex flex-wrap gap-2 items-center">
      {project.techs.map((t) => (
        <span
          key={t}
          className="font-mono text-[11px] bg-surface border border-border rounded-md px-2 py-1 text-muted"
        >
          {t}
        </span>
      ))}
    </div>

    <div className="px-6 md:px-8 py-4 border-t border-border flex flex-wrap gap-4 justify-center">
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        aria-label={`GitHub link for ${project.name}`}
        className="font-mono text-xs px-4 py-2 rounded-md border border-accent/40 text-accent hover:bg-accent hover:text-black transition"
      >
        GitHub Link
      </a>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Live demo for ${project.name}`}
          className="font-mono text-xs px-4 py-2 rounded-md bg-accent text-black hover:opacity-80 transition"
        >
          Live Demo
        </a>
      )}
    </div>
  </article>
)

const ArrowButton = ({ dir, onClick, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={dir === 'prev' ? 'Previous project' : 'Next project'}
    className="w-11 h-11 rounded-full border border-border bg-card text-primary flex items-center justify-center transition hover:border-accent hover:text-accent disabled:opacity-30 disabled:pointer-events-none"
  >
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={dir === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
    </svg>
  </button>
)

const Projects = () => {
  const trackRef = useRef(null)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(projects.length)

  const measure = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const slide = el.querySelector('[data-slide]')
    if (!slide) return
    const step = slide.offsetWidth + 24
    const perView = Math.max(1, Math.round((el.clientWidth + 24) / step))
    const total = Math.max(1, projects.length - perView + 1)
    setPages(total)
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    setPage(atEnd ? total - 1 : Math.min(total - 1, Math.round(el.scrollLeft / step)))
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const goTo = (i) => {
    const el = trackRef.current
    const slide = el?.querySelector('[data-slide]')
    if (!el || !slide) return
    el.scrollTo({ left: i * (slide.offsetWidth + 24), behavior: 'smooth' })
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') goTo(Math.min(pages - 1, page + 1))
    if (e.key === 'ArrowLeft') goTo(Math.max(0, page - 1))
  }

  return (
    <section id="projects" className="py-24 px-8 md:px-16 max-w-7xl mx-auto">
      <div className="flex items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono text-accent text-xs tracking-[3px] mb-3">WORK</p>
          <h2 className="text-4xl md:text-5xl font-extrabold">Featured Projects</h2>
        </div>
        <div className="hidden sm:flex gap-3">
          <ArrowButton dir="prev" onClick={() => goTo(page - 1)} disabled={page === 0} />
          <ArrowButton dir="next" onClick={() => goTo(page + 1)} disabled={page >= pages - 1} />
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={measure}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-label="Projects slider"
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden focus:outline-none"
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
      <div className="flex items-center justify-center gap-2 mt-8">
        {Array.from({ length: pages }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === page}
            className={`w-2.5 h-2.5 rounded-full ${
              i === page ? 'bg-accent' : 'bg-border'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects