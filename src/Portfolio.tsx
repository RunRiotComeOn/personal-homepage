import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Biohazard,
  BookOpen,
  CalendarDays,
  Camera,
  ExternalLink,
  Gamepad2,
  Gem,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Music2,
  Plane,
  Play,
  Trophy,
  X,
} from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import './portfolio-index.css';
import './Portfolio.css';
import VisitorMap from './components/VisitorMap';

const navLinks = [
  { label: 'ABOUT', href: '#about' },
  { label: 'PRINCIPLES', href: '#principles' },
  { label: 'RESEARCH', href: '#research' },
  { label: 'PUBLICATIONS', href: '#publications' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'LIFE', href: '#life' },
  { label: 'CONTACT', href: '#contact' },
];

const researchExperiences = [
  {
    institution: 'UIUC',
    lab: 'TRAIS Lab',
    year: '2026',
    logo: `${import.meta.env.BASE_URL}uiuc-logo.svg`,
    details: (
      <>
        Advised by{' '}
        <a href="https://jiaqima.github.io/" target="_blank" rel="noreferrer">
          Prof. Jiaqi W. Ma
        </a>
      </>
    ),
  },
  {
    institution: 'UC Davis',
    lab: 'LUKA Lab',
    year: '2026',
    logo: `${import.meta.env.BASE_URL}uc-davis-logo.svg`,
    details: (
      <>
        Advised by{' '}
        <a href="https://muhaochen.github.io/" target="_blank" rel="noreferrer">
          Prof. Muhao Chen
        </a>
        ; working closely with{' '}
        <a href="https://darthzhu.github.io/" target="_blank" rel="noreferrer">
          Tinghui Zhu
        </a>
      </>
    ),
  },
  {
    institution: 'Fudan University',
    lab: 'DISC Lab',
    year: '2025',
    logo: `${import.meta.env.BASE_URL}fudan-logo.svg`,
    details: (
      <>
        Advised by{' '}
        <a
          href="http://www.fudan-disc.com/people/zywei"
          target="_blank"
          rel="noreferrer"
        >
          Prof. Zhongyu Wei
        </a>
      </>
    ),
  },
];

const publications = [
  {
    title: 'Reliable Knowledge Acquisition for Continual Learning Agents',
    compactTitle: true,
    authors: 'Yixu Huang, Jiaqi W. Ma',
    venue: 'arXiv 2026',
    type: 'Preprint',
    image: `${import.meta.env.BASE_URL}rika-method.png`,
    description:
      'RIKA combines hierarchical knowledge extraction with evidence-based admission, helping continual learning agents reuse reliable knowledge from ongoing task experience without additional validation tasks.',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2610.21739' },
      { label: 'Code', href: 'https://github.com/RunRiotComeOn' },
    ],
  },
  {
    title: 'GUI Agents for Continual Game Generation',
    authors: 'Yixu Huang*, Bo Li*, Na Li*, Zhe Wang, et al.',
    venue: 'EMNLP 2026 Findings',
    type: 'Poster',
    image: `${import.meta.env.BASE_URL}play2code-overview.png`,
    description:
      'PlaytestArena and Play2Code turn game playtesting into a sustained coding-and-playing loop, enabling GUI agents to evaluate and improve playable games.',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2605.28258' },
      {
        label: 'Project',
        href: 'https://continual-game-generation.vercel.app/',
      },
    ],
  },
  {
    title: 'Learning Adaptive Reasoning Paths for Efficient Visual Reasoning',
    compactTitle: true,
    authors: 'Yixu Huang, Tinghui Zhu, Muhao Chen',
    venue: 'EACL 2027 Findings',
    type: 'Poster',
    image: `${import.meta.env.BASE_URL}avr-figure1.png`,
    description:
      'AVR dynamically selects efficient visual reasoning paths while preserving correctness, reducing token usage by 50–90% across VQA benchmarks.',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2604.14568' },
      { label: 'Code', href: 'https://github.com/RunRiotComeOn/AVR' },
    ],
  },
  {
    title:
      'ACE: Self-Evolving LLM Coding Framework via Adversarial Unit Test Generation and Preference Optimization',
    compactTitle: true,
    titleLines: [
      'ACE: Self-Evolving LLM Coding Framework via',
      'Adversarial Unit Test Generation and Preference Optimization',
    ],
    authors: 'Yixu Huang, Xinglei Yu, Zhongyu Wei',
    venue: 'ICLR 2026 Workshop RSI',
    type: 'Spotlight',
    image: `${import.meta.env.BASE_URL}ace-pipeline.png`,
    description:
      'ACE replaces saturated output-based verification with execution-centric adversarial supervision for stronger code generation and generalization.',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2605.16299' },
      { label: 'Code', href: 'https://github.com/RunRiotComeOn' },
    ],
  },
];

const education = [
  {
    period: '2025 · Fall',
    school: 'University of California, Davis',
    degree: 'Exchange Student in Computer Science',
    place: 'Davis, California',
  },
  {
    period: '2023 — Present',
    school: 'Fudan University',
    degree: 'B.S. in Data Science and Big Data Technology',
    place: 'Shanghai, China',
  },
];

const awards = [
  ['2025', "Dean's Honor List", 'UC Davis College of Engineering · Top 8%'],
  [
    '2025',
    'Second Prize',
    'China Undergraduate Mathematical Contest in Modeling',
  ],
  ['2024', 'First-class Scholarship', 'Fudan University · Top 5%'],
  ['2024', 'Outstanding Student Award', 'Fudan University · Top 5%'],
];

const lifeImages = [
  {
    src: `${import.meta.env.BASE_URL}life-hiking.jpg`,
    label: 'Hiking',
    alt: 'Hiking in the mountains',
  },
  {
    src: `${import.meta.env.BASE_URL}life-photography.jpg`,
    label: 'Photography',
    alt: 'Photography',
  },
  {
    src: `${import.meta.env.BASE_URL}life-travel.jpg`,
    label: 'Travel',
    alt: 'Traveling',
  },
  {
    src: `${import.meta.env.BASE_URL}life-reading.jpg`,
    label: 'Reading',
    alt: 'Reading',
  },
];

function SectionHeading({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <span>{eyebrow}</span>
      <h2>{children}</h2>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="site-shell">
      <header
        className={isScrolled ? 'site-header is-scrolled' : 'site-header'}
      >
        <a className="wordmark" href="#top" aria-label="Back to top">
          <span>Yixu</span>
          <span>Huang</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? 'site-nav is-open' : 'site-nav'}>
          <a className="atlas-nav-entry" href="./play-atlas/"><Gamepad2 size={18} /> PLAY ATLAS</a>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero-section" id="about">
          <div className="hero-copy">
            <a className="atlas-hero-entry" href="./play-atlas/">
              <span className="atlas-entry-icon"><Gamepad2 size={30} /></span>
              <span><small>EXPLORE MY PLAYABLE WORLD</small><strong>Play Atlas <ArrowUpRight size={27} /></strong><span>Become an orca. Find your own way through my ocean.</span></span>
            </a>
            <p className="hero-kicker">Hi there!</p>
            <h1>
              I&apos;m <span>Yixu Huang</span>
            </h1>
            <p className="hero-contact">
              Contact: yixuhuang23 <span>[at]</span> m.fudan.edu.cn
            </p>

            <div className="hero-bio">
              <p>
                I am an undergraduate student at{' '}
                <strong className="blue-underline">Fudan University</strong>,
                studying Data Science and Big Data Technology. I am currently working under{' '}
                <a className="blue-underline" href="https://jiaqima.github.io/" target="_blank" rel="noreferrer">
                  Prof. Jiaqi W. Ma
                </a>{' '}
                at UIUC.
              </p>
              <Dialog.Root>
                <p>
                  I study <span className="blue-underline">language agents</span> that venture into the real world,
                  learn through interaction, and keep growing with every experience.{' '}
                  <Dialog.Trigger asChild>
                    <button className="sop-video-tag" type="button" aria-label="Curious about my research interests? Watch my 3-min SOP video">
                      <Play size={11} fill="currentColor" aria-hidden="true" />
                      Curious about my research interests? Watch my 3-min SOP video
                    </button>
                  </Dialog.Trigger>
                </p>
                <Dialog.Portal>
                  <Dialog.Overlay className="sop-video-overlay" />
                  <Dialog.Content className="sop-video-dialog">
                    <div className="sop-video-heading">
                      <div>
                        <Dialog.Title>My Statement of Purpose</Dialog.Title>
                        <Dialog.Description>Yixu Huang · A visual introduction to my research vision</Dialog.Description>
                      </div>
                      <Dialog.Close className="sop-video-close" aria-label="Close video"><X size={23} /></Dialog.Close>
                    </div>
                    <video controls playsInline preload="metadata" aria-label="Yixu Huang's Statement of Purpose">
                      <source src={`${import.meta.env.BASE_URL}videos/yixu_huang_sop_reel_v2.mp4`} type="video/mp4" />
                      Your browser does not support embedded video.
                    </video>
                    <a className="sop-video-direct" href={`${import.meta.env.BASE_URL}videos/yixu_huang_sop_reel_v2.mp4`} target="_blank" rel="noreferrer">
                      Open video in a new tab <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
              <p>
                Beyond research, I build games, take photos, hike, read, and
                keep looking for new places to explore.
              </p>
            </div>

            <div className="hero-actions" aria-label="Profile links">
              <a className="button button-primary" href="mailto:yixuhuang23@m.fudan.edu.cn">
                <Mail size={17} />
                Email
              </a>
              <a
                className="button"
                href="https://scholar.google.com/citations?user=ZBJHQB0AAAAJ&hl=en&oi=sra"
                target="_blank"
                rel="noreferrer"
              >
                <GraduationCap size={17} />
                Scholar
              </a>
              <a
                className="button"
                href="https://github.com/RunRiotComeOn"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={19} />
                GitHub
              </a>
              <a
                className="button"
                href="https://x.com/YixuHuang342"
                target="_blank"
                rel="noreferrer"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.487 3.24H4.3l13.31 17.403Z" />
                </svg>
                X
              </a>
              <a
                className="button"
                href="https://yxsophie.itch.io"
                target="_blank"
                rel="noreferrer"
              >
                <Gamepad2 size={19} />
                Itch.io
              </a>
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <div className="portrait-accent" aria-hidden="true" />
            <img
              className="hero-portrait"
              src={`${import.meta.env.BASE_URL}hero-portrait.jpg`}
              alt="Yixu Huang"
            />
          </div>
        </section>

        <section className="principles-section" id="principles">
          <p className="principles-label">RESEARCH IDEAL</p>
          <blockquote>
            <span>I believe the world runs on a surprisingly small set of principles,</span>
            each taking different forms across problems and fields.
          </blockquote>
          <p className="principles-note">
            Our task is to peel away the noise, layer by layer, until the problem
            can be made no simpler. What remains often reveals a familiar
            principle—one we have encountered elsewhere, now offering a way forward.
          </p>
        </section>

        <section className="content-section" id="research">
          <SectionHeading eyebrow="01 / RESEARCH">
            Research experience
          </SectionHeading>

          <div className="research-list">
            {researchExperiences.map((experience) => (
              <article className="research-row" key={experience.institution}>
                <time>{experience.year}</time>
                <div className="research-logo">
                  <img
                    src={experience.logo}
                    alt={`${experience.institution} logo`}
                  />
                </div>
                <div>
                  <p className="row-label">{experience.institution}</p>
                  <h3>{experience.lab}</h3>
                  <p>{experience.details}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section publications-section" id="publications">
          <SectionHeading eyebrow="02 / SELECTED WORK">
            Selected Publications
          </SectionHeading>
          <p style={{ fontSize: '13px', color: 'var(--muted)', margin: '-12px 0 28px', lineHeight: 1.6 }}>
            For a full list, see{' '}
            <a href="https://scholar.google.com/citations?user=ZBJHQB0AAAAJ&hl=en&oi=sra" target="_blank" rel="noreferrer" className="blue-underline">
              Google Scholar
            </a>.
          </p>

          <div className="publication-list">
            {publications.map((publication, index) => (
              <article className="publication-row" key={publication.title}>
                <div className="publication-index">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <a
                  className="publication-image"
                  href={publication.links[0].href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${publication.title}`}
                >
                  <img
                    src={publication.image}
                    alt={`${publication.title} overview`}
                  />
                </a>
                <div className="publication-copy">
                  <div className="publication-meta">
                    <span>{publication.venue}</span>
                    <span>{publication.type}</span>
                  </div>
                  <h3 className={publication.compactTitle ? 'publication-title-compact' : undefined}>
                    {publication.titleLines
                      ? publication.titleLines.map((line, lineIndex) => (
                          <span className="publication-title-line" key={line}>
                            {lineIndex > 0 ? ' ' : ''}{line}
                          </span>
                        ))
                      : publication.title}
                  </h3>
                  <p className="authors">{publication.authors}</p>
                  <p className="publication-description">
                    {publication.description}
                  </p>
                  <div className="text-links">
                    {publication.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="experience">
          <SectionHeading eyebrow="03 / BACKGROUND">
            Education & honors
          </SectionHeading>

          <div className="split-section">
            <div>
              <h3 className="subsection-title">
                <BookOpen size={20} />
                Education
              </h3>
              <div className="timeline">
                {education.map((item) => (
                  <article key={item.school}>
                    <time>{item.period}</time>
                    <h4>{item.school}</h4>
                    <p>{item.degree}</p>
                    <span>
                      <MapPin size={13} />
                      {item.place}
                    </span>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h3 className="subsection-title">
                <Trophy size={20} />
                Honors
              </h3>
              <div className="honors-list">
                {awards.map(([year, title, detail]) => (
                  <article key={`${year}-${title}`}>
                    <time>{year}</time>
                    <div>
                      <h4>{title}</h4>
                      <p>{detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="life-section" id="life">
          <div className="life-heading">
            <SectionHeading eyebrow="04 / OFF THE CLOCK">
              Personal life
            </SectionHeading>
            <div className="life-notes">
              <p>
                Beyond research, I enjoy making, exploring, and staying curious
                through music, travel, and creative projects.
              </p>
            </div>
          </div>

          <div className="life-grid">
            {lifeImages.map((image) => (
              <figure key={image.label}>
                <img src={image.src} alt={image.alt} />
                <figcaption>{image.label}</figcaption>
              </figure>
            ))}
          </div>

          <div className="interest-links">
            <div className="interest-item">
              <Music2 size={20} />
              <span>
                I have completed Grade 10 in China&apos;s amateur piano grading
                system and reached Performance Grade Level I. Beyond the piano,
                I also play the zhongruan, ukulele, and handpan.
              </span>
            </div>

            <div className="interest-item">
              <Plane size={20} />
              <span>
                I have visited nearly 20 countries—and I am always ready to
                explore one more.
              </span>
            </div>

            <div className="interest-item">
              <Camera size={20} />
              <span>
                I have long wanted to publish a photobook of my own and give
                rock climbing a try.
              </span>
            </div>

            <a
              className="interest-item interest-link"
              href="https://yxsophie.itch.io/one-button-boss"
              target="_blank"
              rel="noreferrer"
            >
              <Gamepad2 size={20} />
              <span>
                I build games for fun—play <strong>One Button Boss</strong>.
              </span>
              <ExternalLink size={17} />
            </a>

            <a
              className="interest-item interest-link"
              href="https://runriotcomeon.github.io/Global_Gemstone_Map/"
              target="_blank"
              rel="noreferrer"
            >
              <Gem size={20} />
              <span>
                I&apos;m also fascinated by gemstones—explore the{' '}
                <strong>Global Gemstone Map</strong>.
              </span>
              <ExternalLink size={17} />
            </a>

            <div className="interest-item">
              <Biohazard size={20} />
              <span>
                I&apos;m a huge <strong>Resident Evil</strong> fan—if you are too,
                I&apos;d love to chat about the series, its lore, and survival horror.
              </span>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="contact-eyebrow">LET&apos;S TALK</p>
          <h2>Interested in ideas that are simple, useful, and built to last.</h2>
          <p>
            I am always happy to discuss research collaborations, new projects,
            or opportunities in AI and machine learning.
          </p>
          <a href="mailto:yixuhuang23@m.fudan.edu.cn">
            yixuhuang23@m.fudan.edu.cn
            <ArrowUpRight size={19} />
          </a>
        </section>
        <VisitorMap widgetSrc="https://mapmyvisitors.com/map.js?d=yEdpSewF8c_nFzfsO4OGZvJbAFg-bTT7bLDFljnziUU&cl=ffffff&w=a&t=tt" />
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Yixu Huang</span>
        <span>
          <CalendarDays size={14} />
          Last updated July 2026
        </span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
