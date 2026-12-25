import { useState } from 'react'
import { ORIENTATION_VIDEO, pathways } from '../data/catalog'
import type { AuthView } from './SiteHeader'
import './HeroSection.css'

type HeroSectionProps = {
  onSelectPathway: (pathwayId: string) => void
  onAuth: (view: AuthView) => void
}

export function HeroSection({ onSelectPathway, onAuth }: HeroSectionProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  const embedUrl = `https://www.youtube-nocookie.com/embed/${ORIENTATION_VIDEO.youtubeId}?start=${ORIENTATION_VIDEO.startSeconds}&rel=0`

  return (
    <section className="hero-section" id="top" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            DEAFOP SHULE · VISUAL-FIRST LEARNING HUB
          </p>

          <h1 id="hero-heading" className="hero-title">
            Practical skills, built for <span className="hero-title__accent">visual learning.</span>
          </h1>

          <p className="hero-lead">
            Explore life skills, vocational training, and entrepreneurship with Kenyan Sign Language, captions, and
            clear lesson guides—designed for Deaf and hearing learners across Kenya.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#catalogue">
              Browse course catalogue <span aria-hidden="true">↓</span>
            </a>
            <button className="btn btn-secondary" type="button" onClick={() => onAuth('signup')}>
              Create free profile
            </button>
          </div>

          <div className="hero-pathways" aria-label="Jump directly to a learning pathway">
            <p className="hero-pathways__label">Jump straight to a pathway:</p>
            <div className="hero-pathways__grid">
              {pathways.map((pathway) => (
                <button
                  key={pathway.id}
                  type="button"
                  className={`pathway-pill pathway-pill--${pathway.accent}`}
                  onClick={() => onSelectPathway(pathway.id)}
                >
                  <span className="pathway-pill__top">
                    <span className="pathway-pill__num">{pathway.number}</span>
                    <span className="pathway-pill__icon" aria-hidden="true">
                      {pathway.icon}
                    </span>
                  </span>
                  <span className="pathway-pill__title">{pathway.shortTitle}</span>
                  <span className="pathway-pill__count">
                    {pathway.courses.length} {pathway.courses.length === 1 ? 'item' : 'items'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="hero-media" aria-label="Shule orientation video">
          <div className="orientation-card">
            <div className="orientation-card__header">
              <div>
                <span className="badge badge--cobalt">Orientation video</span>
                <h2 className="orientation-card__title">{ORIENTATION_VIDEO.title}</h2>
              </div>
              <span className="orientation-card__control-note">Plays only when you click</span>
            </div>

            <div className="orientation-frame">
              {isVideoLoaded ? (
                <iframe
                  src={embedUrl}
                  title={ORIENTATION_VIDEO.title}
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="orientation-poster-btn"
                  onClick={() => setIsVideoLoaded(true)}
                  aria-label="Play DEAFOP Shule orientation video"
                >
                  <img
                    src={ORIENTATION_VIDEO.poster}
                    alt={ORIENTATION_VIDEO.posterAlt}
                    width={720}
                    height={405}
                  />
                  <span className="orientation-poster-scrim" aria-hidden="true" />
                  <span className="orientation-play-chip">
                    <span className="orientation-play-circle" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.8-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14Z" />
                      </svg>
                    </span>
                    <span className="orientation-play-text">
                      <strong>Watch orientation</strong>
                      <span>Starts at 0:14 · YouTube player</span>
                    </span>
                  </span>
                </button>
              )}
            </div>

            <div className="orientation-card__footer">
              <div className="orientation-badges" aria-label="Accessibility formats">
                {ORIENTATION_VIDEO.formats.map((format) => (
                  <span key={format} className="badge badge--leaf">
                    <span aria-hidden="true">✓</span> {format}
                  </span>
                ))}
              </div>
              <p className="orientation-card__caption">{ORIENTATION_VIDEO.caption}</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
