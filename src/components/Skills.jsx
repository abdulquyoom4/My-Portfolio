const categories = [
  {
    title: 'Frontend',
    blurb: 'Fast, responsive interfaces',
    icon: (
      <path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm5 14h6m-3-2v2" />
    ),
    items: [
      { name: 'React.js', mono: 'Re' },
      { name: 'Next.js', mono: 'Nx' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'Vite', mono: 'Vt' },
    ],
  },
  {
    title: 'Backend',
    blurb: 'Secure, scalable APIs',
    icon: (
      <path d="M5 4h14a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zm0 10h14a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4a1 1 0 011-1zM8 7h.01M8 17h.01" />
    ),
    items: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'JWT & Auth', mono: 'Jw' },
    ],
  },
  {
    title: 'Database',
    blurb: 'Data modelling & storage',
    icon: (
      <path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    ),
    items: [
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'Firebase', mono: 'Fb' },
    ],
  },
  {
    title: 'Mobile',
    blurb: 'Cross-platform apps',
    icon: (
      <path d="M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zm3 15h2" />
    ),
    items: [
      { name: 'Flutter', mono: 'Fl' },
      { name: 'Dart', mono: 'Da' },
    ],
  },
  {
    title: 'Languages',
    blurb: 'Core foundations',
    icon: <path d="M8 8l-4 4 4 4m8-8l4 4-4 4m-5-10l-2 12" />,
    items: [
      { name: 'JavaScript', mono: 'JS' },
      { name: 'HTML5', mono: 'H5' },
      { name: 'CSS3', mono: 'C3' },
    ],
  },
  {
    title: 'Tools & Deploy',
    blurb: 'Workflow and shipping',
    icon: (
      <path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.4 2.4-2.6-.6-.6-2.6 2.6-2.2z" />
    ),
    items: [
      { name: 'Git & GitHub', mono: 'Gt' },
      { name: 'Vercel', mono: 'Vc' },
      { name: 'VS Code', mono: 'Vs' },
    ],
  },
]

const Chip = ({ name, mono }) => (
  <li className="flex items-center gap-3 bg-surface border border-border rounded-xl px-3 py-2.5 transition-colors duration-200 hover:border-accent/50 hover:bg-accent/5">
    <span className="w-9 h-9 shrink-0 rounded-lg bg-gradient-to-br from-accent/20 to-accent2/20 border border-accent/20 flex items-center justify-center font-mono text-xs font-bold text-accent">
      {mono}
    </span>
    <span className="text-sm font-semibold text-primary">{name}</span>
  </li>
)

const CategoryCard = ({ title, blurb, icon, items }) => (
  <div className="group relative bg-card border border-border rounded-2xl p-6 overflow-hidden transition-colors duration-300 hover:border-accent/40">
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

    <div className="flex items-center gap-4 mb-5">
      <span className="w-11 h-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {icon}
        </svg>
      </span>
      <div>
        <h3 className="text-lg font-bold leading-tight">{title}</h3>
        <p className="text-xs text-muted">{blurb}</p>
      </div>
    </div>

    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
      {items.map((item) => (
        <Chip key={item.name} {...item} />
      ))}
    </ul>
  </div>
)

const Skills = () => (
  <section id="skills" className="py-20 px-8 md:px-16 max-w-7xl mx-auto">
    <p className="font-mono text-accent text-xs tracking-[3px] mb-3">EXPERTISE</p>
    <h2 className="text-4xl font-extrabold mb-3">Tech Stack</h2>
    <p className="text-muted max-w-xl mb-12">
      The tools I use to design, build and ship full-stack web and mobile products.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((c) => (
        <CategoryCard key={c.title} {...c} />
      ))}
    </div>
  </section>
)

export default Skills
