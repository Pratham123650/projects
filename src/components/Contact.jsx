import Reveal from './Reveal.jsx'
import { PROFILE } from '../data/content.js'

/* Contact — direct, dependable ways to establish the final connection. */

const CHANNELS = [
  {
    label: 'Email',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: PROFILE.githubLabel,
    href: PROFILE.github,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-3.2c0-.9-.2-1.6-.7-2.1 2.4-.3 4.9-1.2 4.9-5.4 0-1.2-.4-2.2-1.1-3 .1-.3.5-1.4-.1-2.9 0 0-.9-.3-3 1.1a10.4 10.4 0 0 0-5.5 0c-2.1-1.4-3-1.1-3-1.1-.6 1.5-.2 2.6-.1 2.9-.7.8-1.1 1.8-1.1 3 0 4.2 2.5 5.1 4.9 5.4-.4.4-.6 1-.7 1.7-.6.3-2.2.8-3.2-.9-.6-1-1.6-1.1-1.6-1.1" />
        <path d="M9 20.5c-4.5 1.4-4.5-2-6-2.5" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: PROFILE.linkedinLabel,
    href: PROFILE.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <section id="contact" data-module="MODULE_09 · CONNECTION">
      <div className="container">
        <Reveal>
          <div className="card contact-panel" data-sv="CONNECTION_NODE">
            <div className="contact-info">
              <span className="section-eyebrow mono">Establish a new connection</span>
              <h2 className="contact-title">Ready to <em>connect?</em></h2>
              <p className="contact-sub">
                Open to internships, collaborations, and conversations about systems,
                networking, and infrastructure.
              </p>

              <div className="contact-channels">
                {CHANNELS.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    className="contact-channel"
                    data-cursor="open"
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    <span className="ch-icon">{channel.icon}</span>
                    <span>
                      <strong>{channel.label}</strong>
                      <span>{channel.value}</span>
                    </span>
                  </a>
                ))}
              </div>

              <svg className="contact-route" viewBox="0 0 220 40" aria-hidden="true">
                <path className="cr-path" d="M 6 20 H 150" />
                <circle className="cr-node" cx="160" cy="20" r="5" />
                <circle className="cr-node-halo" cx="160" cy="20" r="11" />
              </svg>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
