import { useEffect, useMemo, useState } from 'react'
import { Icon } from './Icon'
import { experience, projects, stackGroups, type Locale, ui } from './content'

const EMAIL = 'gs.rodrigueess@gmail.com'
const GITHUB = 'https://github.com/GustavoSRodriguess'
const LINKEDIN = 'https://www.linkedin.com/in/gustavo-schneider-rodrigues/'
const LANGUAGE_KEY = 'portfolio-language'
const BASE_URL = import.meta.env.BASE_URL

function App() {
  const [locale, setLocale] = useState<Locale>('pt')
  const [copied, setCopied] = useState(false)
  const copy = ui[locale]
  const nextLocale = locale === 'pt' ? 'en' : 'pt'

  const date = useMemo(() => new Date().getFullYear(), [])

  useEffect(() => {
    const saved = window.localStorage.getItem(LANGUAGE_KEY)
    if (saved === 'en' || saved === 'pt') {
      setLocale(saved)
    }
  }, [])

  useEffect(() => {
    const targetId = decodeURIComponent(window.location.hash.slice(1))
    if (!targetId) return

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView()
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_KEY, locale)
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
    document.title =
      locale === 'pt'
        ? 'Gustavo S. Rodrigues — Engenheiro de Software'
        : 'Gustavo S. Rodrigues — Software Engineer'

    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) {
      description.content =
        locale === 'pt'
          ? 'Portfólio de Gustavo S. Rodrigues — Engenheiro de Software focado em back-end, segurança e sistemas full-stack.'
          : 'Portfolio of Gustavo S. Rodrigues — Software Engineer focused on back-end, security, and full-stack systems.'
    }
  }, [locale])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      document.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      const input = document.createElement('textarea')
      input.value = EMAIL
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }

    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  function toggleLocale() {
    setLocale(nextLocale)
  }

  return (
    <>
      <a className="skip-link" href="#main">
        {locale === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}
      </a>

      <div className="site-shell">
        <header className="topbar" aria-label={locale === 'pt' ? 'Navegação principal' : 'Main navigation'}>
          <a className="brand" href="#top" aria-label="Gustavo S. Rodrigues">
            <span className="brand-mark" aria-hidden="true">
              G<span>.</span>
            </span>
            <span className="brand-name">GUSTAVO / S.R.</span>
          </a>

          <nav className="nav-links">
            <a href="#projects">{copy.nav.work}</a>
            <a href="#experience">{copy.nav.experience}</a>
            <a href="#stack">{copy.nav.stack}</a>
            <a href="#about">{copy.nav.about}</a>
          </nav>

          <div className="topbar-actions">
            <button
              className="locale-toggle"
              type="button"
              onClick={toggleLocale}
              aria-label={copy.localeLabel}
            >
              <span className={locale === 'pt' ? 'active' : ''}>PT</span>
              <span aria-hidden="true">/</span>
              <span className={locale === 'en' ? 'active' : ''}>EN</span>
            </button>
            <a
              className="cv-link"
              href={`${BASE_URL}CV_Gustavo_Fullstack.pdf`}
              download
              aria-label={copy.cvLabel}
            >
              {copy.cv}
              <Icon name="download" />
            </a>
          </div>
        </header>

        <main id="main">
          <section className="hero" id="top" aria-labelledby="hero-title">
            <div className="hero-grid">
              <div className="hero-copy" data-reveal>
                <div className="availability">
                  <span aria-hidden="true" />
                  {copy.available}
                </div>
                <p className="role">{copy.role}</p>
                <h1 id="hero-title">
                  <span>{copy.heroTitleA}</span>
                  <span>{copy.heroTitleB}</span>
                  <span className="accent">{copy.heroTitleC}</span>
                </h1>
                <p className="hero-body">{copy.heroBody}</p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#projects">
                    {copy.seeWork}
                    <Icon name="arrow" />
                  </a>
                  <a className="button button-ghost" href={`mailto:${EMAIL}`}>
                    {copy.letsTalk}
                  </a>
                </div>
                <p className="location">
                  <Icon name="pin" />
                  {copy.location}
                </p>
              </div>

              <aside className="system-panel" aria-label={copy.systemCard.label} data-reveal>
                <div className="panel-top">
                  <span>{copy.systemCard.label}</span>
                  <span className="panel-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="profile-row">
                  <div className="avatar-wrap">
                    <img
                      src={`${BASE_URL}avatar.png`}
                      width="160"
                      height="160"
                      alt={locale === 'pt' ? 'Foto de perfil de Gustavo Rodrigues' : 'Portrait of Gustavo Rodrigues'}
                    />
                    <span className="avatar-status" aria-hidden="true" />
                  </div>
                  <div>
                    <strong>{copy.systemCard.title}</strong>
                    <span>{copy.systemCard.subtitle}</span>
                  </div>
                </div>
                <div className="pipeline" aria-label={locale === 'pt' ? 'Processo de trabalho' : 'Working process'}>
                  <div>
                    <span>INPUT</span>
                    <strong>{copy.systemCard.input}</strong>
                  </div>
                  <span className="pipeline-arrow" aria-hidden="true">→</span>
                  <div>
                    <span>PROCESS</span>
                    <strong>{copy.systemCard.process}</strong>
                  </div>
                  <span className="pipeline-arrow" aria-hidden="true">→</span>
                  <div>
                    <span>OUTPUT</span>
                    <strong>{copy.systemCard.output}</strong>
                  </div>
                </div>
                <div className="panel-status">
                  <span>
                    <i aria-hidden="true" />
                    STATUS
                  </span>
                  <strong>{copy.systemCard.status}</strong>
                </div>
                <div className="panel-decoration" aria-hidden="true">
                  <span>01</span>
                  <span>10</span>
                  <span>11</span>
                  <span>01</span>
                  <span>00</span>
                  <span>10</span>
                </div>
              </aside>
            </div>

            <div className="stats" data-reveal>
              {copy.stats.map((stat, index) => (
                <div className="stat" key={stat.label}>
                  <span className="stat-index">0{index + 1}</span>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="section projects-section" id="projects" aria-labelledby="projects-title">
            <SectionHeader
              kicker={copy.projectsKicker}
              title={copy.projectsTitle}
              body={copy.projectsBody}
              titleId="projects-title"
            />

            <div className="project-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card ${project.featured ? 'project-featured' : ''} ${project.image ? 'project-with-media' : ''}`}
                  id={`project-${project.id}`}
                  key={project.id}
                  data-reveal
                >
                  <div className="project-head">
                    <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="project-eyebrow">{project.eyebrow[locale]}</span>
                  </div>
                  <h3>{project.name}</h3>
                  {project.image ? (
                    <figure className="project-media">
                      <div className="project-media-frame">
                        <img
                          src={`${BASE_URL}${project.image.src}`}
                          alt={project.image.alt[locale]}
                          width="1600"
                          height="1000"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <figcaption>{project.image.caption[locale]}</figcaption>
                    </figure>
                  ) : null}
                  <div className="project-story">
                    <div>
                      <span>{copy.problem}</span>
                      <p>{project.problem[locale]}</p>
                    </div>
                    <div>
                      <span>{copy.solution}</span>
                      <p>{project.solution[locale]}</p>
                    </div>
                    <div className="project-contribution">
                      <span>{copy.contribution}</span>
                      <p>{project.contribution[locale]}</p>
                    </div>
                  </div>
                  <ul className="tags" aria-label="Technologies">
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {project.github ? (
                    <div className="project-links">
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <Icon name="github" />
                        {copy.source}
                        <Icon name="external" />
                      </a>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
            <a className="all-work-link" href={GITHUB} target="_blank" rel="noreferrer">
              {locale === 'pt' ? 'Ver todos os projetos no GitHub' : 'Explore all projects on GitHub'}
              <Icon name="arrow" />
            </a>
          </section>

          <section className="section experience-section" id="experience" aria-labelledby="experience-title">
            <div className="experience-intro" data-reveal>
              <p className="section-kicker">{copy.experienceKicker}</p>
              <h2 id="experience-title">{copy.experienceTitle}</h2>
              <p>{copy.experienceBody}</p>
            </div>

            <div className="timeline">
              {experience.map((item, index) => (
                <article className="timeline-item" key={`${item.company}-${item.period.en}`} data-reveal>
                  <div className="timeline-marker">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="timeline-meta">
                    <span>{item.period[locale]}</span>
                    <strong>{item.company}</strong>
                  </div>
                  <div className="timeline-content">
                    <h3>{item.role[locale]}</h3>
                    <p>{item.description[locale]}</p>
                    {item.highlights.length > 0 ? (
                      <ul>
                        {item.highlights.map((highlight) => (
                          <li key={highlight.en}>{highlight[locale]}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section stack-section" id="stack" aria-labelledby="stack-title">
            <SectionHeader
              kicker={copy.stackKicker}
              title={copy.stackTitle}
              titleId="stack-title"
            />
            <div className="stack-grid">
              {stackGroups.map((group) => (
                <article className="stack-card" key={group.index} data-reveal>
                  <header>
                    <span>{group.index}</span>
                    <h3>{group.label[locale]}</h3>
                  </header>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="section about-section" id="about" aria-labelledby="about-title">
            <div className="about-grid">
              <div className="about-title" data-reveal>
                <p className="section-kicker">{copy.aboutKicker}</p>
                <h2 id="about-title">{copy.aboutTitle}</h2>
                <div className="about-cross" aria-hidden="true">
                  <span />
                  <span />
                </div>
              </div>
              <div className="about-copy" data-reveal>
                <p>{copy.aboutBodyA}</p>
                <p>{copy.aboutBodyB}</p>
                <div className="about-facts">
                  <div>
                    <span>{copy.educationLabel}</span>
                    <strong>{copy.education}</strong>
                    <small>{copy.educationMeta}</small>
                  </div>
                  <div>
                    <span>{copy.languageLabel}</span>
                    <strong>{copy.languages}</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="contact-section" id="contact" aria-labelledby="contact-title">
            <div className="contact-inner" data-reveal>
              <p className="section-kicker">{copy.contactKicker}</p>
              <h2 id="contact-title">{copy.contactTitle}</h2>
              <p>{copy.contactBody}</p>
              <div className="contact-actions">
                <a className="button button-primary" href={`mailto:${EMAIL}`}>
                  <Icon name="mail" />
                  {copy.email}
                </a>
                <button className="button button-ghost copy-button" type="button" onClick={copyEmail}>
                  <Icon name={copied ? 'check' : 'copy'} />
                  {copied ? copy.copied : copy.copy}
                </button>
              </div>
              <div className="social-row">
                <span>{copy.social}</span>
                <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Icon name="github" />
                  GitHub
                </a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Icon name="linkedin" />
                  LinkedIn
                </a>
              </div>
              <span className="copy-status" role="status" aria-live="polite">
                {copied ? copy.copied : ''}
              </span>
            </div>
          </section>
        </main>

        <footer className="footer">
          <p>© {date} {copy.footer}</p>
          <p>{copy.footerNote}</p>
          <a href="#top" aria-label={locale === 'pt' ? 'Voltar ao topo' : 'Back to top'}>
            ↑
          </a>
        </footer>
      </div>
    </>
  )
}

type SectionHeaderProps = {
  kicker: string
  title: string
  body?: string
  titleId: string
}

function SectionHeader({ kicker, title, body, titleId }: SectionHeaderProps) {
  return (
    <div className="section-heading" data-reveal>
      <p className="section-kicker">{kicker}</p>
      <div>
        <h2 id={titleId}>{title}</h2>
        {body ? <p>{body}</p> : null}
      </div>
    </div>
  )
}

export default App
