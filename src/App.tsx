import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUp, ArrowUpRight, Award, BarChart3, Bot, Brain, Briefcase, Check, Cloud,
  Copy, Database, ExternalLink, FileText, Flame, Gem, Github, Globe, GraduationCap, Hammer,
  Layers, Linkedin, Mail, Medal, Menu, MessageSquareText, Network, Puzzle, Server, Sun,
  Terminal, Timer, Wrench, X, Zap, type LucideIcon,
} from 'lucide-react';
import { FaCss3Alt, FaHtml5, FaJava, FaLinux } from 'react-icons/fa';
import { SiGit, SiGithub, SiJavascript, SiNodedotjs, SiPython, SiReact, SiVercel, SiVite } from 'react-icons/si';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

const profileImage = 'https://avatars.githubusercontent.com/u/233470661?v=4';
// Update these anytime — leaving any field as '' hides it automatically.
const resumeUrl = '/resume.pdf';
const email = 'abhayking136@gmail.com';

const projects = [
  {
    number: '01',
    category: 'Robotics / ROS',
    name: '3-DOF Pick-and-Place Robotic Arm',
    description: 'Design and simulation of a robotic manipulator with forward and inverse kinematics, built during the Def-Space Autumn Internship.',
    tech: 'ROS · URDF · FK / IK',
    href: 'https://github.com/KuldeepYadav099/robotic-manipulator-simulation',
    demo: '',
    proof: '/certs/bserc-evaluation.webp',
    proofLabel: 'Evaluation report (47/50)',
  },
  {
    number: '02',
    category: 'Full stack / Team project',
    name: 'Pharmacy Web Application',
    description: 'A team-built pharmacy web app with a React front end, an Express API, a MongoDB database, Stripe and Cloudinary.',
    tech: 'REACT · EXPRESS · MONGODB · STRIPE · CLOUDINARY',
    href: 'https://github.com/KuldeepYadav099/pharmacy-app',
    demo: 'https://pharmacy-frontend-tan.vercel.app/',
    proof: '',
    proofLabel: '',
  },
  {
    number: '03',
    category: 'Machine learning / Python',
    name: 'Sentiment Analysis',
    description: 'A Python project that classifies the sentiment of text using machine learning.',
    tech: 'PYTHON · NLP · TEXT CLASSIFICATION',
    href: 'https://github.com/KuldeepYadav099/sentiment-analysis-project',
    demo: '',
    proof: '',
    proofLabel: '',
  },
];

const experiences = [
  {
    role: 'Def-Space Autumn Intern',
    org: 'Bharat Space Education Research Centre (BSERC)',
    period: '6 weeks · 2026',
    badge: '47 / 50 Evaluation',
    bullets: [
      'Designed and simulated a 3-DOF pick-and-place robotic manipulator using ROS, URDF, and forward/inverse kinematics.',
      'Scored 47/50 overall on the official BSERC project evaluation, including 10/10 in both Project Understanding and Implementation.',
    ],
    links: [
      { label: 'Internship certificate', href: '/certs/bserc-internship.webp' },
      { label: 'Evaluation report', href: '/certs/bserc-evaluation.webp' },
    ],
  },
  {
    role: 'AI Virtual Intern (PBEL)',
    org: 'IBM · IBMMooc Skills Network',
    period: '6 weeks · Sep 2025',
    badge: 'Verified Credential',
    bullets: [
      'Completed a 6-week Project-Based Experiential Learning virtual internship focused on Artificial Intelligence via FutureSkills Prime.',
      'Applied core AI and machine learning concepts to structured problem-solving exercises.',
    ],
    links: [
      { label: 'Verify credential', href: 'https://courses.ibmmooc.skillsnetwork.site/certificates/42cbcc01e2a04a37b09737d0d11ba76e' },
      { label: 'View certificate', href: '/certs/ibm-pbel.webp' },
    ],
  },
];

const certificates = [
  {
    title: 'Def-Space Autumn Internship 2026',
    issuer: 'Bharat Space Education Research Centre',
    date: '6 weeks · 2026',
    image: '/certs/bserc-internship.webp',
    href: '',
  },
  {
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    date: 'Aug 25, 2026',
    image: '/certs/ibm-skillsbuild.webp',
    href: 'https://www.credly.com/badges/de530aa4-0a9e-4d74-ba4c-ed8193afa430',
  },
  {
    title: 'PBEL 6-week Virtual Internship · Artificial Intelligence',
    issuer: 'IBM · IBMMooc',
    date: 'Sep 29, 2025',
    image: '/certs/ibm-pbel.webp',
    href: 'https://courses.ibmmooc.skillsnetwork.site/certificates/42cbcc01e2a04a37b09737d0d11ba76e',
  },
  {
    title: 'Digital Application Fundamentals (STEM)',
    issuer: 'FutureSkills Prime · Nasscom IT-ITeS SSC',
    date: 'Sep 8, 2025',
    image: '/certs/nasscom.webp',
    href: '',
  },
];

const skillGroups = [
  {
    title: 'Languages', icon: Terminal,
    items: [
      { label: 'Python', icon: SiPython, color: '#4b8bbe' },
      { label: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { label: 'Java', icon: FaJava, color: '#f89820' },
    ],
  },
  {
    title: 'Web', icon: Globe,
    items: [
      { label: 'HTML', icon: FaHtml5, color: '#e34f26' },
      { label: 'CSS', icon: FaCss3Alt, color: '#2d9cf0' },
      { label: 'React', icon: SiReact, color: '#61dafb' },
      { label: 'Node.js', icon: SiNodedotjs, color: '#6cc24a' },
      { label: 'Express.js', icon: Layers, color: '#d7dbe0' },
      { label: 'MongoDB', icon: Database, color: '#6cc24a' },
    ],
  },
  {
    title: 'Intelligent systems', icon: Brain,
    items: [
      { label: 'Machine Learning', icon: Network, color: '#b770f5' },
      { label: 'AI', icon: Bot, color: '#51f5d7' },
      { label: 'NLP', icon: MessageSquareText, color: '#f58ab4' },
      { label: 'Data Science', icon: BarChart3, color: '#ffb84d' },
    ],
  },
  {
    title: 'Cloud, Linux & tools', icon: Wrench,
    items: [
      { label: 'Cloud Fundamentals', icon: Server, color: '#38bdf8' },
      { label: 'Linux', icon: FaLinux, color: '#fcc624' },
      { label: 'Vite', icon: SiVite, color: '#9f7aea' },
      { label: 'Vercel', icon: SiVercel, color: '#ffffff' },
      { label: 'Git', icon: SiGit, color: '#f05032' },
      { label: 'GitHub', icon: SiGithub, color: '#e6edf3' },
    ],
  },
];

type Tile = { icon: LucideIcon; label: string; value?: number; text?: string; delta?: number; anim: string; featured?: boolean };
type Hobby = { name: string; label: string; note: string; logo: string; accent: string; tags: string[]; tiles: Tile[] };

// Stats come from the Duolingo profile and Chess.com ratings (Dec 2026). Edit the numbers here to update them.
const hobbies: Hobby[] = [
  {
    name: 'Duolingo',
    label: 'Language learning',
    note: 'Learning since March 2025',
    logo: '/logos/duolingo.svg',
    accent: '#58cc02',
    tags: ['English', 'Chess', 'German', 'Japanese'],
    tiles: [
      { icon: Flame, label: 'Day streak', value: 511, anim: 'flame', featured: true },
      { icon: Zap, label: 'Total XP', value: 195558, anim: 'zap' },
      { icon: Gem, label: 'Current league', text: 'Diamond', anim: 'gem' },
      { icon: Medal, label: 'Top 3 finishes', value: 21, anim: 'medal' },
    ],
  },
  {
    name: 'Chess',
    label: 'Chess.com ratings',
    note: 'Calculating moves, one rating point at a time',
    logo: '/logos/chess.svg',
    accent: '#8fbf4d',
    tags: ['Chess.com'],
    tiles: [
      { icon: Puzzle, label: 'Puzzles', value: 987, delta: 48, anim: 'puzzle', featured: true },
      { icon: Sun, label: 'Daily', value: 796, anim: 'sun' },
      { icon: Zap, label: 'Blitz', value: 722, delta: 48, anim: 'zap' },
      { icon: Timer, label: 'Rapid', value: 675, delta: 88, anim: 'timer' },
    ],
  },
];

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(value);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1800, 1);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return <span ref={ref}>{n.toLocaleString('en-US')}</span>;
}

function tilt(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
  el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
  el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(0)}%`);
  el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(0)}%`);
}

function untilt(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty('--rx', '0deg');
  el.style.setProperty('--ry', '0deg');
}

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function Home() {
  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const [live, setLive] = useState<any>(null);
    useEffect(() => {
    let active = true;
    let inFlight = false;

    const refreshStats = async () => {
      if (inFlight) return;
      inFlight = true;
      try {
        const response = await fetch('/api/stats', { cache: 'no-store' });
        if (!response.ok) throw new Error(`Stats request failed: ${response.status}`);
        const data = await response.json();
        if (active) setLive(data);
      } catch (error) {
        // Keep the most recently received values visible if an API is temporarily unavailable.
        console.warn('Could not refresh live profile stats:', error);
      } finally {
        inFlight = false;
      }
    };

    refreshStats();
    const interval = window.setInterval(refreshStats, 60_000);
    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') refreshStats();
    };
    window.addEventListener('focus', refreshStats);
    document.addEventListener('visibilitychange', refreshWhenVisible);

    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener('focus', refreshStats);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, []);
  const liveValue = (hobby: string, label: string): number | undefined =>
    ({
      'Duolingo|Day streak': live?.duolingo?.streak,
      'Duolingo|Total XP': live?.duolingo?.xp,
      'Chess|Daily': live?.chess?.daily,
      'Chess|Blitz': live?.chess?.blitz,
      'Chess|Rapid': live?.chess?.rapid,
    } as Record<string, number | undefined>)[`${hobby}|${label}`];

  const handleCopyEmail = () => {
    if (!email) return;
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <main className="portfolio-shell">
      <header className="site-nav container">
        <a className="brand" href="#home" aria-label="Kuldeep Yadav, home" data-testid="link-home">
          <span className="brand-mark">KY</span>
          <span>Kuldeep Yadav</span>
        </a>
        <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={`nav-links${menuOpen ? ' mobile-open' : ''}`} aria-label="Main navigation">
          <a href="#story" onClick={closeMenu} data-testid="link-about">About</a>
          <a href="#focus" onClick={closeMenu}>Skills</a>
          <a href="#work" onClick={closeMenu} data-testid="link-projects">Projects</a>
          <a href="#experience" onClick={closeMenu} data-testid="link-experience">Experience</a>
          <a href="#journey" onClick={closeMenu} data-testid="link-journey">Credentials</a>
          <a href="#contact" onClick={closeMenu} className="nav-contact" data-testid="link-contact">Let’s connect <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-grid" />
        <div className="hero-orbit" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="hero-intro eyebrow"><i className="status-dot" /> Curious mind. Building in public.</div>
            <h1 id="hero-title"><span className="first">Kuldeep</span><span className="last">Yadav.</span></h1>
            <p className="hero-role"><strong>B.Tech Computer Science student</strong> turning curiosity into code — exploring web development, machine learning, and the path to cloud engineering.</p>
            <div className="hero-actions">
              <a href="#work" className="button-primary" data-testid="link-explore-work">Explore my work <ArrowDown size={16} /></a>
              <a href="https://www.linkedin.com/in/kuldeep-yadav-b526b043a/" target="_blank" rel="noreferrer" className="button-ghost" data-testid="link-linkedin-hero"><Linkedin size={16} /> Say hello</a>
              {resumeUrl && <a href={resumeUrl} download className="button-ghost"><FileText size={16} /> Download resume</a>}
            </div>
            <div className="hero-micro">
              <span>Vishveshwarya Group of Institutions</span>
              <span>Learning by building</span>
            </div>
          </div>
          <div className="portrait-wrap" aria-label="Portrait of Kuldeep Yadav">
            <div className="portrait-card" />
            <div className="portrait-frame">
              <img src={profileImage} alt="Kuldeep Yadav" data-testid="img-kuldeep-profile" />
              <div className="portrait-caption">
                <div><small>Developer in progress</small><strong>Always learning.</strong></div>
                <div className="portrait-stamp">BUILD<br />/ REPEAT</div>
              </div>
            </div>
            <span className="portrait-tag">Ideas into interfaces · one build at a time</span>
          </div>
        </div>
        <a href="#story" className="scroll-cue" aria-label="Scroll to about section">SCROLL TO EXPLORE</a>
      </section>

      <div className="ticker" aria-label="Areas of interest">
        <div className="ticker-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
              {['PYTHON', 'WEB DEVELOPMENT', 'MACHINE LEARNING', 'NLP', 'CLOUD ENGINEERING', 'BUILD · LEARN · REPEAT'].map((item) => <span key={`${copy}-${item}`}>{item}</span>)}
            </div>
          ))}
        </div>
      </div>

      <section className="section" id="story">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-index">01 / THE STORY</span><h2>Curiosity, with<br />a direction.</h2></div>
            <div className="lead-block">
              <p>I’m a B.Tech Computer Science student who enjoys turning ideas into practical software. I’m building my foundation in full-stack development and exploring AI/ML, while learning through projects, experimentation and collaboration.</p>
              <div className="lead-pills">
                <span><GraduationCap size={14} /> B.Tech CSE</span>
                <span><Cloud size={14} /> Cloud engineer in the making</span>
                <span><Hammer size={14} /> Learning by building</span>
              </div>
            </div>
          </div>
          <div className="story">
            <aside className="story-aside">
              <div className="big-note">A student today.<br />A cloud engineer in the making.</div>
              <p>I’m pursuing B.Tech in Computer Science at Vishveshwarya Group of Institutions, with a growing interest in coding, web development, and machine learning.</p>
            </aside>
            <div className="story-list">
              <article className="story-row">
                <div className="story-marker">01</div>
                <div><h3>Start with the fundamentals</h3><p>Python, JavaScript, Java, and the building blocks of the web give me ways to turn a problem into something tangible.</p></div>
              </article>
              <article className="story-row">
                <div className="story-marker">02</div>
                <div><h3>Follow the data</h3><p>Machine learning, data science, and natural language processing let me explore how software can find patterns in the world around us.</p></div>
              </article>
              <article className="story-row">
                <div className="story-marker">03</div>
                <div><h3>Keep expanding the toolkit</h3><p>Building full-stack web apps with React, Node.js, Express, MongoDB, Vite, and Vercel alongside Linux and Git workflows.</p></div>
              </article>
              <article className="story-row">
                <div className="story-marker">04</div>
                <div><h3>Build toward what’s next</h3><p>The goal is to become a cloud engineer and give my best in the sector. Every new concept is another step toward that future.</p></div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="focus">
        <div className="container skills-layout">
          <div>
            <span className="section-index">02 / CURRENT SIGNAL</span>
            <h2>Learning<br />in motion.</h2>
            <p className="skills-lead">A practical mix of foundations and new frontiers. The aim is not to collect tools — it’s to understand what I can make with them.</p>
            <div className="learning-bar"><span className="mono">NOW EXPLORING</span><i /><span className="mono">NEXT: CLOUD</span></div>
          </div>
          <div className="skill-groups">
            {skillGroups.map((group) => {
              const GroupIcon = group.icon;
              return (
                <div className="skill-group" key={group.title}>
                  <h3><GroupIcon size={14} /> {group.title}</h3>
                  <ul className="skill-list">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.label} style={{ '--c': item.color } as CSSProperties}>
                          <span className="skill-icon"><Icon size={18} /></span>
                          {item.label}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section project-section" id="work">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-index">03 / PROJECT LOG</span><h2>Selected projects.</h2></div>
            <p>A selection of academic, internship and hands-on projects. Each one represents a problem explored and a skill put into practice.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number} data-testid={`card-project-${project.number}`}>
                <div>
                  <span className="project-type">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <div>
                  <div className="project-tech">{project.tech}</div>
                <div className="project-actions">
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="project-link">Live demo <ExternalLink size={14} /></a>}
                    {project.proof && <a href={project.proof} target="_blank" rel="noreferrer" className="project-link"><FileText size={14} /> {project.proofLabel || 'View proof'}</a>}
                    {project.href && <a href={project.href} target="_blank" rel="noreferrer" className="project-link">Source code <Github size={14} /></a>}
                    {!project.href && !project.demo && !project.proof && <span className="project-note">Project details available on request</span>}
                </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section exp-section" id="experience">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-index">04 / EXPERIENCE</span><h2>Internships &amp;<br />real-world work.</h2></div>
            <p>Hands-on engineering experience in robotics simulation and artificial intelligence.</p>
          </div>
          <div className="exp-grid">
            {experiences.map((exp) => (
              <article className="exp-card reveal" key={exp.role}>
                <div className="exp-head">
                  <div>
                    <span className="eyebrow">{exp.period}</span>
                    <h3>{exp.role}</h3>
                    <div className="exp-org"><Briefcase size={14} /> {exp.org}</div>
                  </div>
                  <span className="exp-badge"><Award size={13} /> {exp.badge}</span>
                </div>
                <ul className="exp-bullets">
                  {exp.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <div className="exp-links">
                  {exp.links.map((lnk) => (
                    <a key={lnk.label} href={lnk.href} target="_blank" rel="noreferrer" className="cert-verify">
                      {lnk.label} <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="journey">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-index">05 / CREDENTIALS</span><h2>Proof of progress.</h2></div>
            <p>Verified certifications and technical milestones backing my coursework.</p>
          </div>
          <div className="cert-grid cert-grid-2">
            {certificates.map((cert) => (
              <article className="cert-card reveal" key={cert.title}>
                <a href={cert.image} target="_blank" rel="noreferrer" className="cert-img" aria-label={`Open ${cert.title} full size`}>
                  <img src={cert.image} alt={`${cert.title} certificate`} loading="lazy" />
                </a>
                <div className="cert-info">
                  <span className="eyebrow">{cert.date}</span>
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                  {cert.href && (
                    <a href={cert.href} target="_blank" rel="noreferrer" className="cert-verify">
                      Verify <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="workshop-note reveal">
            <span className="eyebrow">ADDITIONAL WORKSHOP</span>
            <p>
              <strong>AI Workshop · National Space Day 2026</strong> — Bharat Space Education Research Centre (Aug 23, 2026 · 3 hours) ·{' '}
              <a href="/certs/bserc-ai-workshop.webp" target="_blank" rel="noreferrer" className="cert-verify">
                View certificate <ArrowUpRight size={13} />
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="beyond">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-index">06 / OFF THE KEYBOARD</span><h2>Beyond code.</h2></div>
            <p>Daily habits that train patience, focus and consistency.</p>
          </div>
          <div className="hobby-grid">
            {hobbies.map((h) => (
              <article
                className="hobby-card reveal"
                key={h.name}
                style={{ '--accent': h.accent } as CSSProperties}
                onMouseMove={tilt}
                onMouseLeave={untilt}
              >
                <img className="hobby-bg" src={h.logo} alt="" aria-hidden="true" />
                <div className="hobby-head">
                  <span className="eyebrow">{h.label}</span>
                  <h3>{h.name}</h3>
                  <p>{h.note}</p>
                </div>
                <div className="tile-grid">
                  {h.tiles.map((t) => {
                    const Icon = t.icon;
                    return (
                      <div className={`tile${t.featured ? ' featured' : ''}`} key={t.label}>
                        <Icon className={`tile-icon ${t.anim}`} size={24} />
                        <div className="tile-body">
                          <strong>{t.value !== undefined ? <CountUp value={liveValue(h.name, t.label) ?? t.value} /> : t.text}</strong>
                          {t.delta && <em className="delta"><ArrowUp size={11} />{t.delta}</em>}
                          <small>{t.label}</small>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="chips">
                  {h.tags.map((tag) => <span className="chip" key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="goal-band" aria-labelledby="goal-heading">
        <div className="container goal-inner">
          <div><span className="eyebrow">THE DIRECTION FROM HERE</span><h2 id="goal-heading">Cloud is<br />the horizon.</h2></div>
          <p className="goal-aside">The ambition is clear: become a cloud engineer, keep learning, and give my best to the sector. The path there is built one curious step at a time.</p>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-main">
            <div>
              <span className="section-index">07 / KEEP IN TOUCH</span>
              <h2>Have a project<br />or opportunity? <span>Let’s talk.</span></h2>
              <p className="contact-note">I’m open to connecting with developers, mentors and teams working on interesting ideas.</p>
              {email && (
                <div className="email-bar">
                  <a href={`mailto:${email}`} className="button-primary" data-testid="link-email">
                    <Mail size={15} /> {email}
                  </a>
                  <button type="button" onClick={handleCopyEmail} className="button-ghost" data-testid="button-copy-email">
                    {copied ? <><Check size={15} /> Copied!</> : <><Copy size={15} /> Copy email</>}
                  </button>
                </div>
              )}
            </div>
            <div className="social-links">
              <a className="linkedin" href="https://www.linkedin.com/in/kuldeep-yadav-b526b043a/" target="_blank" rel="noreferrer" data-testid="link-linkedin"><span>LinkedIn</span><Linkedin size={16} /><Linkedin className="social-bg" size={64} strokeWidth={1} aria-hidden="true" /></a>
              <a className="github" href="https://github.com/KuldeepYadav099" target="_blank" rel="noreferrer" data-testid="link-github"><span>GitHub</span><Github size={16} /><Github className="social-bg" size={64} strokeWidth={1} aria-hidden="true" /></a>
              {resumeUrl && <a className="resume" href={resumeUrl} download data-testid="link-resume-footer"><span>Download Resume</span><FileText size={16} /><FileText className="social-bg" size={64} strokeWidth={1} aria-hidden="true" /></a>}
            </div>
          </div>
          <div className="footer-bottom"><span>Kuldeep Yadav / Portfolio</span><span>B.Tech Computer Science · Vishveshwarya Group of Institutions</span><a href="#home">Back to top <ArrowUp size={12} /></a></div>
          <blockquote className="quote">Stay curious. Build with purpose. Keep getting better.</blockquote>
        </div>
      </footer>
    </main>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
