import type { Course, Pathway } from '../data/catalog'
import './CourseCard.css'

type CourseCardProps = {
  course: Course
  pathway: Pathway
  featured?: boolean
  onSelect: (course: Course, pathway: Pathway) => void
}

export function CourseCard({ course, pathway, featured = false, onSelect }: CourseCardProps) {
  const visibleTopics = course.topics.slice(0, 3)
  const remainingCount = course.topics.length - visibleTopics.length

  return (
    <article className={`course-card${featured ? ' course-card--featured' : ''}`}>
      <div className="course-card__media">
        <img
          src={course.thumbnail}
          alt={course.thumbnailAlt}
          loading="lazy"
          style={{ objectPosition: course.objectPosition ?? '50% 30%' }}
        />
        <span className={`course-card__pathway badge badge--${pathway.accent}`}>
          <span aria-hidden="true">{pathway.icon}</span> {pathway.shortTitle}
        </span>
        <span className="course-card__count">
          {course.videoCount ?? 'Learning unit'}
        </span>
      </div>

      <div className="course-card__body">
        <p className="course-card__collection">{course.collection}</p>
        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__summary">{course.summary}</p>

        <ul className="course-card__topics" aria-label="Sample topics">
          {visibleTopics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
          {remainingCount > 0 && <li className="course-card__topics-more">+{remainingCount} more</li>}
        </ul>

        <div className="course-card__footer">
          <div className="course-card__formats" aria-label="Available accessibility formats">
            {course.accessibilityFormats.map((format) => (
              <span key={format} className="format-chip">
                {format}
              </span>
            ))}
          </div>

          <button
            type="button"
            className="course-card__action"
            onClick={() => onSelect(course, pathway)}
            aria-label={`View details for ${course.title}`}
          >
            View details <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>
  )
}
