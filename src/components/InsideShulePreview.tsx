import { useState } from 'react'
import { journeySteps, SAMPLE_LESSON, transcriptLines } from '../data/shulePreview'
import type { AuthView } from './SiteHeader'
import './InsideShulePreview.css'

type InsideShulePreviewProps = {
  onAuth: (view: AuthView) => void
}

export function InsideShulePreview({ onAuth }: InsideShulePreviewProps) {
  const [showKslWindow, setShowKslWindow] = useState(true)
  const [showCaptions, setShowCaptions] = useState(true)
  const [activeLineIndex, setActiveLineIndex] = useState(0)

  const activeLine = transcriptLines[activeLineIndex] ?? transcriptLines[0]
  const progressPercent = Math.round(((activeLineIndex + 1) / transcriptLines.length) * 100)

  return (
    <section className="shule-preview-section" id="inside-shule" aria-labelledby="inside-shule-heading">
      <div className="container">
        <div className="shule-preview-head">
          <div>
            <p className="eyebrow">HOW LEARNING WORKS INSIDE SHULE</p>
            <h2 id="inside-shule-heading" className="shule-preview-title">
              A classroom built around visual clarity.
            </h2>
            <p className="shule-preview-lead">
              Try the interactive lesson preview below. Toggle the KSL sign window, turn captions on or off, or click
              any transcript line to see how Shule keeps every lesson easy to follow.
            </p>
          </div>
          <span className="badge badge--amber">Interactive preview · No login required</span>
        </div>

        <div className="classroom-shell">
          <div className="classroom-stage">
            <div className="classroom-stage__topbar">
              <div className="classroom-stage__meta">
                <span className="classroom-stage__course">{SAMPLE_LESSON.courseTitle}</span>
                <strong className="classroom-stage__lesson">{SAMPLE_LESSON.lessonTitle}</strong>
              </div>

              <div className="classroom-toggles" role="group" aria-label="Lesson accessibility controls">
                <button
                  type="button"
                  className={`stage-toggle${showKslWindow ? ' is-on' : ''}`}
                  aria-pressed={showKslWindow}
                  onClick={() => setShowKslWindow((on) => !on)}
                >
                  <span className="stage-toggle__dot" aria-hidden="true" />
                  KSL window: {showKslWindow ? 'On' : 'Off'}
                </button>
                <button
                  type="button"
                  className={`stage-toggle${showCaptions ? ' is-on' : ''}`}
                  aria-pressed={showCaptions}
                  onClick={() => setShowCaptions((on) => !on)}
                >
                  <span className="stage-toggle__dot" aria-hidden="true" />
                  Captions: {showCaptions ? 'On' : 'Off'}
                </button>
              </div>
            </div>

            <div className="classroom-viewport">
              <img
                className="classroom-viewport__scene"
                src={SAMPLE_LESSON.sceneImage}
                alt={SAMPLE_LESSON.sceneAlt}
                loading="lazy"
              />
              <div className="classroom-viewport__scrim" aria-hidden="true" />

              {showKslWindow && (
                <div className="ksl-pip" aria-label="Kenyan Sign Language picture-in-picture preview">
                  <img src={SAMPLE_LESSON.kslImage} alt={SAMPLE_LESSON.kslAlt} loading="lazy" />
                  <span className="ksl-pip__tag">KSL · {activeLine.time}</span>
                </div>
              )}

              {showCaptions && (
                <div className="classroom-caption-bar" aria-live="polite">
                  <span className="classroom-caption-cue">{activeLine.cue}</span>
                  <p>{activeLine.text}</p>
                </div>
              )}
            </div>

            <div className="classroom-progress">
              <div className="classroom-progress__labels">
                <span>
                  Step {activeLineIndex + 1} of {transcriptLines.length} · <strong>{activeLine.cue}</strong>
                </span>
                <span>{progressPercent}% previewed</span>
              </div>
              <div className="classroom-progress__track" aria-hidden="true">
                <div className="classroom-progress__fill" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
          </div>

          <aside className="classroom-transcript" aria-label="Interactive lesson transcript">
            <div className="classroom-transcript__head">
              <h3>Clickable transcript</h3>
              <span>Select any line</span>
            </div>

            <ol className="transcript-list">
              {transcriptLines.map((line, index) => {
                const isActive = index === activeLineIndex
                return (
                  <li key={line.id}>
                    <button
                      type="button"
                      className={`transcript-item${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => setActiveLineIndex(index)}
                    >
                      <span className="transcript-item__time">{line.time}</span>
                      <span className="transcript-item__body">
                        <strong>{line.cue}</strong>
                        <span>{line.text}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>

            <div className="classroom-cta-box">
              <p>
                Progress tracking, module checks, certificates, and the CV builder unlock once you create a free learner
                profile.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => onAuth('signup')}>
                Create your free profile to start <span aria-hidden="true">→</span>
              </button>
            </div>
          </aside>
        </div>

        <ol className="journey-grid" aria-label="Four steps inside Shule">
          {journeySteps.map((step) => (
            <li key={step.number} className="journey-card">
              <div className="journey-card__top">
                <span className="journey-card__num">{step.number}</span>
                <span className={`badge badge--${step.accent}`}>{step.badge}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
