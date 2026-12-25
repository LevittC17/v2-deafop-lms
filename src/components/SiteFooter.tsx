import './SiteFooter.css'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="footer-logo" href="#top" aria-label="Back to top of DEAFOP Shule">
              <img
                src="/assets/deafop-logo-transparent.png"
                alt="DEAFOP, Deaf Outreach Program"
                width={156}
                height={38}
              />
            </a>
            <p>
              Visual-first learning, practical skills, and new possibilities with Deaf Outreach Program (DEAFOP Kenya).
            </p>
          </div>

          <div className="footer-col">
            <h2>Explore Shule</h2>
            <a href="https://shule.deafopkenya.org/life-employability-skills/" target="_blank" rel="noreferrer">
              Life &amp; Employability Skills
            </a>
            <a href="https://shule.deafopkenya.org/academic-learning/" target="_blank" rel="noreferrer">
              Academic Learning
            </a>
            <a href="https://shule.deafopkenya.org/language-communication/" target="_blank" rel="noreferrer">
              Language &amp; Communication
            </a>
            <a href="https://shule.deafopkenya.org/cse-learning-media/" target="_blank" rel="noreferrer">
              CSE Learning Media
            </a>
          </div>

          <div className="footer-col">
            <h2>About DEAFOP</h2>
            <a href="https://deafopkenya.org/about-us-2/" target="_blank" rel="noreferrer">
              About us
            </a>
            <a href="https://deafopkenya.org/our-work/" target="_blank" rel="noreferrer">
              Our work
            </a>
            <a href="https://deafopkenya.org/contact-us/" target="_blank" rel="noreferrer">
              Contact
            </a>
            <a href="https://deafopkenya.org/get-involved/" target="_blank" rel="noreferrer">
              Get involved
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© Deaf Outreach Program (DEAFOP Kenya)</span>
          <a href="https://deafopkenya.org/" target="_blank" rel="noreferrer">
            Visit deafopkenya.org <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
