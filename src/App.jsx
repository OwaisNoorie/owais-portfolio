import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail, Moon, Sun, ExternalLink, MapPin, Phone } from 'lucide-react'

/* ------------------ ANIMATION VARIANTS ------------------ */
const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const card = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 220, damping: 20 } },
};

/* --------------------------- DATA --------------------------- */
const DATA = {
  name: 'Owais Noorie',
  role: 'Software Engineer • Full-Stack Developer',
  summary:
    'Full-stack developer skilled in HTML5, CSS3, JavaScript, Java, Python and ReactJS. Strong on responsive design and modern UI/UX practices. Experienced with end-to-end development using SQL/MySQL and MongoDB.',
  location: 'Kolkata, India',
  email: 'owaisnoorie0@gmail.com',
  phone: '9123096195',
  social: {
    github: 'https://github.com/OwaisNoorie',
    linkedin: 'https://www.linkedin.com/in/owais-noorie-302562262',
    resume: '/resume.pdf',
  },
  skills: [
    'Java', 'Python', 'HTML5', 'CSS3', 'JavaScript', 'ReactJS', 'SQL/MySQL', 'MongoDB',
    'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy',
    'OpenCV', 'FastAPI', 'Flask', 'PySpark', 'Matplotlib', 'Seaborn',
    'DSA', 'DBMS', 'Computer Networks', 'Operating Systems'
  ],
  languages: ['English', 'Hindi'],
  achievements: ['5★ in Java (HackerRank)', '5★ in SQL (HackerRank)'],
  certifications: [
    { name: 'Google Cybersecurity Professional Certificate', date: 'Oct 2023', link: 'https://coursera.org/share/be49a1f436c3114c15ea26b550b87346' },
    { name: 'Google UX Design Professional Certificate', date: 'Oct 2023', link: 'https://coursera.org/share/4d2566a77a103827e4c060c481f92187' },
    { name: 'Udemy: Complete Python Programming Course', date: 'May 2025', link: 'http://ude.my/UC-b9e66fe6-ee5e-40a7-a316-da668f8285e4' },
  ],
  projects: [
    {
      title: 'Stock Market Prediction',
      desc: 'Web interface for real-time and predicted stock prices using an LSTM backend. Interactive charts with Chart.js and React.',
      stack: ['React', 'Chart.js', 'LSTM', 'FastAPI/Flask'],
      repo: 'https://github.com/OwaisNoorie',
      link: '#'
    },
    {
      title: 'E-Commerce Website',
      desc: 'Fully functional storefront with product listings, cart, and checkout. HTML/CSS/JS frontend and MySQL backend.',
      stack: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
      repo: 'https://github.com/OwaisNoorie',
      link: '#'
    },
    {
      title: 'Depression Detection System',
      desc: 'Multimodal system using MobileNetV2 for facial and DNN on MFCC for audio; late-fusion; ~71% accuracy.',
      stack: ['Python', 'TensorFlow', 'OpenCV', 'MFCC'],
      repo: 'https://github.com/OwaisNoorie',
      link: '#'
    },
    // New ones you shared:
    {
      title: 'Netflix + IMDB Analysis',
      desc: 'Data analysis of Netflix titles cross-referenced with IMDb ratings; explores genres, release trends, and rating distributions.',
      stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
      repo: 'https://github.com/OwaisNoorie/netflix_imdb_analysis',
      link: 'https://github.com/OwaisNoorie/netflix_imdb_analysis'
    },
    {
      title: 'ChatApp',
      desc: 'Real-time chat application with user auth and live messaging.',
      stack: ['React', 'Node.js', 'Socket.IO', 'MongoDB'],
      repo: 'https://github.com/OwaisNoorie/ChatApp',
      link: 'https://github.com/OwaisNoorie/ChatApp'
    }
  ],
  education: [
    { degree: 'B.Tech, Information Technology', org: 'Bengal Institute of Technology', years: '2021–2025', detail: 'CGPA 8.04' },
    { degree: 'Class XII', org: 'Saifee Hall', years: '2020–2021', detail: '78.25%' },
    { degree: 'Class X', org: 'Saifee Hall', years: '2018–2019', detail: '75.2%' },
  ],
  hobbies: ['Reading', 'Playing Cricket'],
}

/* ---------------------- UI COMPONENTS ---------------------- */
function SectionTitle({ children }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className="text-2xl md:text-3xl font-semibold tracking-tight"
    >
      {children}
    </motion.h2>
  )
}

function Nav() {
  const [dark, setDark] = useState(false)
  return (
    <div className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-black/30 border-b">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <a href="#home" className="font-semibold">{DATA.name}</a>
        <div className="flex items-center gap-2">
          <a href={DATA.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github className="h-5 w-5" />
          </a>
          <a href={DATA.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href={`mailto:${DATA.email}`} aria-label="Email">
            <Mail className="h-5 w-5" />
          </a>
          <a href={DATA.social.resume}>
            <button className="rounded-2xl border px-3 py-1 text-sm">Resume</button>
          </a>
          <button
            onClick={() => { setDark(d => !d); document.documentElement.classList.toggle('dark'); }}
            aria-label="Toggle theme"
            className="p-2 rounded-xl border"
          >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 pt-16 pb-10
                 bg-gradient-to-br from-indigo-50 via-rose-50 to-emerald-50
                 dark:from-indigo-900/20 dark:via-fuchsia-900/10 dark:to-emerald-900/20
                 rounded-3xl"
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-6 items-center"
      >
        <div>
          <p className="text-sm text-gray-500 flex items-center gap-2">
            <MapPin className="h-4 w-4" /> {DATA.location}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 leading-tight text-gradient">
            {DATA.role}
          </h1>
          <p className="mt-3 text-gray-600 max-w-prose dark:text-gray-300">
            {DATA.summary}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 border">
              See Projects <ArrowRight className="h-4 w-4" />
            </a>
            <a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-2 rounded-xl px-4 py-2 border">
              <Mail className="h-4 w-4" /> Contact
            </a>
          </div>
        </div>
        <div className="md:justify-self-end">
          <div className="w-full md:w-80 rounded-2xl border p-4 bg-white/70 dark:bg-white/5 backdrop-blur">
            <h3 className="font-semibold">Available for Work</h3>
            <p className="text-sm text-gray-500">Frontend, full-stack, or AI-enabled apps.</p>
            <div className="text-sm mt-3 space-y-2">
              <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> {DATA.phone}</div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> {DATA.email}</div>
            </div>
            <a className="mt-4 inline-flex w-full justify-center rounded-xl border px-4 py-2" href={DATA.social.linkedin} target="_blank" rel="noreferrer">
              Let's connect
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-10">
      <SectionTitle>Skills</SectionTitle>
      <div className="mt-4 flex flex-wrap gap-2">
        {DATA.skills.map((s) => (
          <span
            key={s}
            className="text-sm py-1 px-3 rounded-xl border cursor-default transition-transform"
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  const [q, setQ] = useState('')
  const filtered = useMemo(() => {
    return DATA.projects.filter((p) =>
      `${p.title} ${p.desc} ${p.stack.join(' ')}`.toLowerCase().includes(q.toLowerCase())
    )
  }, [q])

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <SectionTitle>Projects</SectionTitle>
        <div className="w-full sm:w-72">
          <input className="w-full rounded-xl border px-3 py-2" placeholder="Search projects…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      {/* Animated, staggered project cards */}
      <motion.div
        variants={list}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6"
      >
        {filtered.map((p) => (
          <motion.div
            key={p.title}
            variants={card}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.995 }}
            className="rounded-2xl border p-4 flex flex-col bg-white/70 dark:bg-white/5 backdrop-blur"
          >
            <div className="font-semibold text-lg">{p.title}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">{p.desc}</div>
            <div className="flex flex-wrap gap-2 mt-3">
              {p.stack.map((t) => (
                <span key={t} className="rounded-xl border px-2 py-1 text-xs">{t}</span>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <a href={p.link} target="_blank" rel="noreferrer" className="flex-1 rounded-xl border px-3 py-2 text-center">
                Live <ExternalLink className="inline h-4 w-4 ml-1" />
              </a>
              <a href={p.repo} target="_blank" rel="noreferrer" className="flex-1 rounded-xl border px-3 py-2 text-center">
                Code <Github className="inline h-4 w-4 ml-1" />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <p className="text-gray-500 mt-6">No projects found. Try another search term.</p>
      )}
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-10">
      <SectionTitle>Education</SectionTitle>
      <div className="mt-6 grid gap-4">
        {DATA.education.map((e) => (
          <div key={e.degree + e.org} className="rounded-2xl border p-4 bg-white/70 dark:bg-white/5 backdrop-blur">
            <div className="font-semibold">{e.degree} — {e.org}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">{e.years}{e.detail ? ` • ${e.detail}` : ''}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Extras() {
  return (
    <section id="extras" className="mx-auto max-w-6xl px-4 py-10">
      <SectionTitle>Extras</SectionTitle>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="rounded-2xl border p-4 bg-white/70 dark:bg-white/5 backdrop-blur">
          <div className="font-semibold mb-2">Certifications</div>
          <ul className="text-sm list-disc pl-5 space-y-1">
            {DATA.certifications.map(c => (
              <li key={c.name}><a className="underline" href={c.link} target="_blank" rel="noreferrer">{c.name}</a> — {c.date}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border p-4 bg-white/70 dark:bg-white/5 backdrop-blur">
          <div className="font-semibold mb-2">Achievements</div>
          <ul className="text-sm list-disc pl-5 space-y-1">
            {DATA.achievements.map(a => (<li key={a}>{a}</li>))}
          </ul>
          <div className="font-semibold mt-4 mb-2">Languages</div>
          <div className="flex gap-2 flex-wrap">
            {DATA.languages.map(l => (<span key={l} className="rounded-xl border px-2 py-1 text-xs">{l}</span>))}
          </div>
          <div className="font-semibold mt-4 mb-2">Hobbies</div>
          <div className="flex gap-2 flex-wrap">
            {DATA.hobbies.map(h => (<span key={h} className="rounded-xl border px-2 py-1 text-xs">{h}</span>))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t py-8 mt-10">
      <div className="mx-auto max-w-6xl px-4 text-sm text-gray-600 dark:text-gray-300 flex flex-col md:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} {DATA.name}. All rights reserved.</p>
        <p>Built with React, Vite, and Tailwind.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-zen text-slate-900 dark:text-white">
      <Nav />
      <div className="h-1 w-full gradient-animated" />
      <Hero />
      <Skills />
      <Projects />
      <Education />
      <Extras />
      <Footer />
    </div>
  )
}

