import { useEffect } from 'react'
import Reveal from './Reveal.jsx'
import ArchitectureDiagram from './ArchitectureDiagram.jsx'
import EvidenceGallery from './EvidenceGallery.jsx'
import FinancialModel from './FinancialModel.jsx'
import { PROFILE } from '../data/content.js'

const ExternalIcon = () => (
  <svg className="inline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 5h5v5M19 5l-8 8M9 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />
  </svg>
)

function updateMeta(project) {
  const title = `${project.title} Case Study — ${PROFILE.name}`
  const description = project.desc
  document.title = title

  const pairs = [
    ['meta[name="description"]', 'content', description],
    ['meta[property="og:title"]', 'content', title],
    ['meta[property="og:description"]', 'content', description],
    ['meta[name="twitter:title"]', 'content', title],
    ['meta[name="twitter:description"]', 'content', description],
  ]
  pairs.forEach(([selector, attribute, value]) => {
    const element = document.querySelector(selector)
    if (element) element.setAttribute(attribute, value)
  })
}

function CaseSection({ id, label, title, children }) {
  return (
    <section id={id} className="case-section" aria-labelledby={id + '-heading'}>
      <Reveal>
        <span className="section-eyebrow mono">{label}</span>
        <h2 id={id + '-heading'} className="case-section-title" tabIndex={-1}>{title}</h2>
        {children}
      </Reveal>
    </section>
  )
}

function TechnicalList({ items }) {
  return (
    <ul className="case-list">
      {items.map((item) => (
        <li key={item}>
          <span className="mono case-caret">▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CaseStudy({ project, section }) {
  const evidenceItems = (project.evidence || []).filter((item) => item.src)
  const path = '#/projects/' + project.id
  const architectureTitle = project.diagram?.heading || 'Architecture'
  const isAcademic = Boolean(project.type)
  const sections = [
    { id: 'overview', label: 'Overview', title: project.overviewHeading || 'Overview', content: <p className="case-lede">{project.overview}</p> },
    {
      id: 'goal', label: 'Project brief', title: project.goalHeading || (isAcademic ? 'Objectives' : 'Problem / Goal'),
      content: Array.isArray(project.goal) ? <TechnicalList items={project.goal} /> : <p>{project.goal}</p>,
    },
    {
      id: 'technologies', label: 'Stack', title: project.technologyHeading || 'Technologies Used',
      content: (
        <div className="case-tech-grid">
          {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
        </div>
      ),
    },
    project.diagram && {
      id: 'architecture', label: 'System map', title: architectureTitle,
      content: <ArchitectureDiagram diagram={project.diagram === 'homelab' ? undefined : project.diagram} />,
    },
    ...(project.detailSections || []).filter(({ items }) => items.length > 0).map(({ items, model, ...section }) => ({
      ...section,
      content: model ? <><FinancialModel model={model} /><TechnicalList items={items} /></> : <TechnicalList items={items} />,
    })),
    ...[
      ['implementation', 'Build log', 'Implementation', project.implementation],
      ['security', 'Configuration scope', 'Security Considerations', project.security],
      ['verification', 'Lab results', 'Testing and Verification', project.verification],
      ['challenges', 'Constraints', 'Challenges', project.challenges],
      ['troubleshooting', 'Incident notes', 'Troubleshooting / Solutions', project.solutions],
      ['lessons', 'Retrospective', isAcademic ? 'Future Improvements' : 'What I Learned', project.lessons],
    ].map(([id, label, title, items]) => items?.length > 0 && ({
      id, label, title, content: <TechnicalList items={items} />,
    })),
    evidenceItems.length > 0 && {
      id: 'evidence', label: 'Attachments', title: project.evidenceHeading || 'Technical Evidence',
      content: <EvidenceGallery items={evidenceItems} projectTitle={project.title} />,
    },
    project.excerpts?.length > 0 && {
      id: 'source', label: 'Technical reference', title: 'Code and Configuration',
      content: (
        <div className="case-excerpts">
          {project.excerpts.map((excerpt) => (
            <div key={excerpt.title} className="card case-excerpt">
              <div className="term-bar">
                <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="mono term-title">{excerpt.language}</span>
              </div>
              <div className="case-excerpt-copy">
                <h3>{excerpt.title}</h3>
                <p>{excerpt.description}</p>
              </div>
              <pre tabIndex={0} aria-label={excerpt.title}><code>{excerpt.code}</code></pre>
              {excerpt.download && (
                <a className="u-link case-download" href={excerpt.download.href} download>{excerpt.download.label}</a>
              )}
              {project.documentation && (
                <a className="u-link case-download" href={project.documentation.href}>{project.documentation.label}</a>
              )}
            </div>
          ))}
        </div>
      ),
    },
    project.references?.length > 0 && {
      id: 'references', label: 'Source material', title: 'Selected Research References',
      content: (
        <ul className="case-references">
          {project.references.map(({ href, label, publisher }) => (
            <li key={href}>
              <a className="u-link" href={href}>{label}</a>
              <span>{publisher}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ].filter(Boolean)

  useEffect(() => {
    updateMeta(project)
  }, [project])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const target = section && document.getElementById(section)
      if (target) {
        target.querySelector('h2')?.focus({ preventScroll: true })
        target.scrollIntoView({ block: 'start', behavior: 'instant' })
      } else {
        document.getElementById('case-title')?.focus({ preventScroll: true })
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [project, section])

  return (
    <>
      <a className="skip-link" href="#case-content" onClick={(event) => {
        event.preventDefault()
        document.getElementById('case-content')?.focus()
      }}>Skip to case study</a>
      <header className="case-nav" aria-label="Case study navigation">
        <a className="brand" href={`#/projects/${project.id}`} data-cursor="open">PP<em>_</em></a>
        <a className="case-back mono" href="#projects" data-cursor="open">← BACK TO PROJECTS</a>
      </header>

      <main id="case-content" className="case-main" tabIndex={-1}>
        <header className="case-hero" id="top" data-module="CASE_STUDY · TECHNICAL_RECORD">
          <div className="container case-hero-inner">
            <div className="case-breadcrumb mono">PROJECTS / {project.categories.join(' / ')} / {project.instance}</div>
            <div className="case-hero-grid">
              <div>
                <span className="case-state mono"><i /> {project.type || 'Documented build'}</span>
                <h1 id="case-title" tabIndex={-1}>{project.title}</h1>
                <p>{project.overview}</p>
                {project.scope && <p className="case-scope">{project.scope}</p>}
                <div className="case-actions">
                  {project.diagram && (
                    <a className="btn btn-primary" href={path + '?section=architecture'} data-cursor="open">
                      View {architectureTitle.toLowerCase()} <span className="arrow" aria-hidden="true">↓</span>
                    </a>
                  )}
                  {project.paper && (
                    <a className="btn btn-ghost" href={project.paper.href} download data-cursor="open">{project.paper.label}</a>
                  )}
                  {project.links?.slice(0, 2).map((link) => (
                    <a className="btn btn-ghost" href={link.href} target="_blank" rel="noreferrer" data-cursor="open" key={link.href}>
                      {link.label} <ExternalIcon />
                    </a>
                  ))}
                </div>
              </div>
              <aside className="case-summary card" aria-label="Case study summary">
                <div><span className="mono">INSTANCE</span><strong>{project.instance}</strong></div>
                <div><span className="mono">CATEGORY</span><strong>{project.categories.join(' / ')}</strong></div>
                <div><span className="mono">STATUS</span><strong>{project.status || 'Documented'}</strong></div>
              </aside>
            </div>
          </div>
        </header>

        <div className="container case-content-grid">
          <nav className="case-index" aria-label="On this page">
            <span className="mono">ON THIS PAGE</span>
            {sections.map(({ id, title }) => (
              <a key={id} href={path + '?section=' + id} aria-current={section === id ? 'location' : undefined}>{title}</a>
            ))}
          </nav>

          <div className="case-document">
            {sections.map(({ id, label, title, content }) => (
              <CaseSection key={id} id={id} label={label} title={title}>{content}</CaseSection>
            ))}

            <div className="case-end card">
              <span className="mono">END_OF_RECORD</span>
              <h2>Continue through the system.</h2>
              <div>
                <a className="btn btn-primary" href="#projects">View all projects</a>
                <a className="u-link" href={`mailto:${PROFILE.email}`}>Contact Pratham</a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
