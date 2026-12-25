import type { Course, Pathway } from '../data/catalog'
import { Dialog } from './Dialog'

type CourseDetailDialogProps = {
  course: Course
  pathway: Pathway
  onClose: () => void
  onStartSignup: () => void
}

export function CourseDetailDialog({ course, pathway, onClose, onStartSignup }: CourseDetailDialogProps) {
  return (
    <Dialog title={course.title} onClose={onClose}>
      <div className="detail-hero">
        <img
          src={course.thumbnail}
          alt={course.thumbnailAlt}
          style={{ objectPosition: course.objectPosition ?? '50% 30%' }}
        />
      </div>

      <div className="detail-meta-row">
        <span className={`badge badge--${pathway.accent}`}>
          <span aria-hidden="true">{pathway.icon}</span> Pathway {pathway.number} · {pathway.shortTitle}
        </span>
        <span className="badge badge--neutral">{course.videoCount ?? 'Learning unit'}</span>
        <span className="badge badge--leaf">Course checks &amp; certificate planned</span>
      </div>

      <h2 className="dialog-title">{course.title}</h2>
      <p className="dialog-copy">{course.summary}</p>

      <div className="detail-topics">
        <h3>Topics covered in this {course.type}</h3>
        <ul>
          {course.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>

      <div className="detail-access-note">
        <span className="detail-access-mark" aria-hidden="true">
          ✓
        </span>
        <p>
          <strong>Visual accessibility:</strong> Check each lesson for its available KSL video, captions, and
          transcript. Accessibility formats can vary by item, and diagnostic checks always offer a supportive review
          route.
        </p>
      </div>

      <div className="detail-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            onClose()
            onStartSignup()
          }}
        >
          Create free profile to start <span aria-hidden="true">→</span>
        </button>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Back to catalogue
        </button>
      </div>

      <p className="detail-source-note">
        Drawn from DEAFOP&rsquo;s public {course.collection} library. Pathway groupings are prepared for DEAFOP review.
      </p>
    </Dialog>
  )
}
