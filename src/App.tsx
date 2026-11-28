import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, ArrowRight, MapPin } from 'lucide-react'
import { education, profile, projects, skills } from './data'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
    })
    return () => ctx.revert()
  }, [])
  const close = () => setOpen(false)
  return <main>
    <div className="grain" />
    <header className="topbar">
      <a className="wordmark" href="#home" onClick={close}>SD<span>.</span></a>
      <div className="top-location"><span className="tiny-dot" /> BASED IN GREATER NOIDA, INDIA</div>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'nav show' : 'nav'}>
        <a href="#about" onClick={close}>ABOUT</a><a href="#work" onClick={close}>WORK</a><a href="#skills" onClick={close}>SKILLS</a><a href="#contact" onClick={close}>CONTACT</a>
      </nav>
    </header>

    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-topline">A HUMAN PERSPECTIVE ON TECHNOLOGY</div>
      <motion.div className="portrait-frame" initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }}>
        <div className="portrait-glow" />
        <img src="/images/simran-cutout.png" className="portrait" alt="Portrait of Simran" />
        <div className="portrait-dots" />
      </motion.div>
      <motion.h1 className="hero-name" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .9 }}>Simran</motion.h1>
      <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7, duration: .8 }}>{profile.intro}<br />I’m a Computer Science student with a focus on full-stack development and AI.</motion.p>
      <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}>
        <a className="pill-link" href="#work">Explore my work <ArrowDown size={17} /></a>
        <a className="text-link" href="#contact">Start a conversation <ArrowUpRight size={17} /></a>
      </motion.div>
      <div className="hero-foot"><span>SOFTWARE · FULL STACK · AI/ML</span><span>SCROLL TO DISCOVER ↓</span></div>
    </section>

    <section className="intro-section section-wrap" id="about">
      <div className="eyebrow" data-reveal>01 — A LITTLE ABOUT ME</div>
      <div className="intro-layout">
        <h2 data-reveal>Curious by nature.<br /><em>Engineer by practice.</em></h2>
        <div className="intro-copy" data-reveal><p>I’m Simran, a Computer Science and Engineering student at Galgotias University. I enjoy turning ideas into useful software — working across interfaces, backend systems and the possibilities of artificial intelligence.</p><p>I’m interested in software engineering, backend development and building thoughtful full-stack products. I’m always learning by experimenting, building and understanding how things work under the hood.</p><div className="location-line"><MapPin size={14} /> Greater Noida, India <span>·</span> B.Tech, 2027</div></div>
      </div>
    </section>

    <section className="work-section section-wrap" id="work">
      <div className="eyebrow" data-reveal>02 — SELECTED WORK</div>
      <div className="section-heading" data-reveal><h2>Things I’ve <em>worked on.</em></h2><p>Projects from code, curiosity and problem-solving. Repository details will be expanded as the remaining links are reviewed.</p></div>
      <div className="project-list">{projects.map((p, i) => <motion.article className="project-row" key={p.number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: i * .06 }}>
        <span className="project-num">{p.number}</span><div className="project-main"><span className="project-type">{p.type}</span><h3>{p.name}</h3><p>{p.text}</p><div className="project-tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div></div><div className="project-action">{p.url ? <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} GitHub repository`}><Github size={19} /><ArrowUpRight size={15} /></a> : <span className="pending">{p.status}</span>}</div>
      </motion.article>)}</div>
    </section>

    <section className="skills-section section-wrap" id="skills">
      <div className="eyebrow" data-reveal>03 — THE TOOLKIT</div><div className="section-heading" data-reveal><h2>Technologies & <em>tools.</em></h2><p>A snapshot of the languages, frameworks and tools I’ve worked with.</p></div>
      <div className="skills-grid">{skills.map((s, i) => <div className="skill-group" data-reveal key={s.name}><span>0{i + 1}</span><h3>{s.name}</h3><div>{s.items.map(x => <b key={x}>{x}</b>)}</div></div>)}</div>
    </section>

    <section className="education-section section-wrap">
      <div className="eyebrow" data-reveal>04 — THE LEARNING</div><div className="education-card" data-reveal><div><span className="project-type">2023 — 2027</span><h2>{education.course}</h2><p>{education.school}</p></div><div className="education-result">{education.result}</div></div>
    </section>

    <section className="contact-section section-wrap" id="contact">
      <div className="eyebrow" data-reveal>05 — SAY HELLO</div><div className="contact-inner" data-reveal><h2>Have a good<br /><em>idea in mind?</em></h2><p>I’m open to conversations about internships, entry-level software roles and interesting ideas worth building.</p><a className="email-cta" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={19} /></a></div>
      <footer><span>© {new Date().getFullYear()} SIMRAN</span><div className="socials"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a><a href={profile.resume} download aria-label="Download resume"><Download /></a></div><a href="#home" className="backtop">BACK TO TOP ↑</a></footer>
    </section>
  </main>
}