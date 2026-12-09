import { useEffect, useRef, useState } from 'react'

export default function EvidenceGallery({ items, projectTitle }) {
  const [active, setActive] = useState(null)
  const [zoomed, setZoomed] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!active || !dialog) return undefined
    dialog.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [active])

  return (
    <>
      <div className="evidence-grid">
        {items.map((item) => (
          <article className="evidence-card" key={item.id}>
            <button
              type="button"
              className="evidence-preview"
              onClick={() => {
                setZoomed(false)
                setActive(item)
              }}
              aria-label={'Enlarge ' + item.caption}
              data-cursor="view"
            >
              <img
                src={item.src}
                alt={item.alt || item.caption}
                loading="lazy"
                decoding="async"
              />
              <span className="evidence-expand mono">OPEN FULL SCREEN</span>
            </button>
            <div className="evidence-copy">
              <span className="tag">{item.technology}</span>
              <h3>{item.caption}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={active ? active.caption + ' — ' + projectTitle : 'Project evidence'}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        {active && (
          <div className="lightbox-panel">
            <div className="lightbox-bar mono">
              <span>{active.caption}</span>
              <div className="lightbox-actions">
                <button type="button" aria-pressed={zoomed} onClick={() => setZoomed((value) => !value)}>
                  Original size
                </button>
                <button type="button" onClick={() => dialogRef.current.close()} aria-label="Close evidence viewer">Close ×</button>
              </div>
            </div>
            <div
              className={'lightbox-media' + (zoomed ? ' is-zoomed' : '')}
              tabIndex={zoomed ? 0 : undefined}
              role="region"
              aria-label="Evidence image"
            >
              <img src={active.src} alt={active.alt || active.caption} />
            </div>
            <div className="lightbox-caption">
              <span className="tag">{active.technology}</span>
              <p>{active.description}</p>
              <a className="u-link" href={active.src} target="_blank" rel="noreferrer">Open original-size image</a>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
