import { additionalLibraryItems, allCourses, pathways } from '../data/catalog'
import type { Course, Pathway } from '../data/catalog'
import { CourseCard } from './CourseCard'
import './CatalogueSection.css'

type CatalogueSectionProps = {
  activePathwayId: string
  searchQuery: string
  onPathwayChange: (pathwayId: string) => void
  onSearchChange: (query: string) => void
  onSelectCourse: (course: Course, pathway: Pathway) => void
}

export function CatalogueSection({
  activePathwayId,
  searchQuery,
  onPathwayChange,
  onSearchChange,
  onSelectCourse,
}: CatalogueSectionProps) {
  const pathwayById = new Map(pathways.map((p) => [p.id, p]))
  const selectedPathway = activePathwayId === 'all' ? null : pathwayById.get(activePathwayId) ?? null
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredCourses = allCourses.filter((course) => {
    if (activePathwayId !== 'all' && course.pathwayId !== activePathwayId) {
      return false
    }
    if (!normalizedQuery) return true
    const pathway = pathwayById.get(course.pathwayId)
    const haystack = [
      course.title,
      course.summary,
      course.collection,
      course.topics.join(' '),
      pathway?.title ?? '',
      pathway?.shortTitle ?? '',
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(normalizedQuery)
  })

  return (
    <section className="catalogue-section" id="catalogue" aria-labelledby="catalogue-heading">
      <div className="container">
        <div className="catalogue-header">
          <div>
            <p className="eyebrow">COURSE CATALOGUE</p>
            <h2 id="catalogue-heading" className="catalogue-title">
              Find a course and start learning.
            </h2>
            <p className="catalogue-subtitle">
              Filter by pathway or search by skill, topic, or collection. Every card shows available accessibility
              formats up front.
            </p>
          </div>

          <div className="catalogue-search-box">
            <label htmlFor="catalogue-search" className="sr-only">
              Search courses and topics
            </label>
            <svg
              className="catalogue-search-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="catalogue-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search baking, digital skills, sports, detergent..."
            />
            {searchQuery && (
              <button
                type="button"
                className="catalogue-search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="catalogue-toolbar">
          <div className="pathway-tabs" role="group" aria-label="Filter by learning pathway">
            <button
              type="button"
              className={`pathway-tab${activePathwayId === 'all' ? ' is-active' : ''}`}
              aria-pressed={activePathwayId === 'all'}
              onClick={() => onPathwayChange('all')}
            >
              <span>All pathways</span>
              <span className="pathway-tab__count">{allCourses.length}</span>
            </button>

            {pathways.map((pathway) => (
              <button
                key={pathway.id}
                type="button"
                className={`pathway-tab pathway-tab--${pathway.accent}${activePathwayId === pathway.id ? ' is-active' : ''}`}
                aria-pressed={activePathwayId === pathway.id}
                onClick={() => onPathwayChange(pathway.id)}
              >
                <span aria-hidden="true">{pathway.icon}</span>
                <span>{pathway.shortTitle}</span>
                <span className="pathway-tab__count">{pathway.courses.length}</span>
              </button>
            ))}
          </div>

          <p className="catalogue-status" aria-live="polite">
            Showing <strong>{filteredCourses.length}</strong> of {allCourses.length} items
          </p>
        </div>

        {selectedPathway?.note && (
          <div className="catalogue-pathway-note" role="note">
            <strong>Note on {selectedPathway.title}:</strong> {selectedPathway.note}
          </div>
        )}

        {filteredCourses.length > 0 ? (
          <div className="bento-grid">
            {filteredCourses.map((course, index) => {
              const pathway = pathwayById.get(course.pathwayId)!
              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  pathway={pathway}
                  featured={index === 0 && activePathwayId === 'all' && !normalizedQuery}
                  onSelect={onSelectCourse}
                />
              )
            })}
          </div>
        ) : (
          <div className="catalogue-empty">
            <h3>No courses match &ldquo;{searchQuery}&rdquo;</h3>
            <p>Try searching for pastry, digital, detergent, teamwork, or switch back to all pathways.</p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                onPathwayChange('all')
                onSearchChange('')
              }}
            >
              Reset filters
            </button>
          </div>
        )}

        <div className="library-strip" aria-labelledby="library-strip-heading">
          <div className="library-strip__head">
            <div>
              <p className="eyebrow">MORE IN THE SHULE LIBRARY</p>
              <h3 id="library-strip-heading">Academic subjects, KSL reference &amp; learning media</h3>
            </div>
            <a
              className="btn btn-secondary btn-sm"
              href="https://shule.deafopkenya.org/"
              target="_blank"
              rel="noreferrer"
            >
              Open full Shule portal <span aria-hidden="true">↗</span>
            </a>
          </div>

          <ul className="library-strip__list">
            {additionalLibraryItems.map((item) => (
              <li key={item.title}>
                <a className="library-tile" href={item.href} target="_blank" rel="noreferrer">
                  <span className="library-tile__cat">{item.category}</span>
                  <span className="library-tile__title">{item.title}</span>
                  <span className="library-tile__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
