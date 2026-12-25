import { partners } from '../data/catalog'
import './PartnerRecognition.css'

export function PartnerRecognition() {
  return (
    <section className="partners-section" id="partners" aria-labelledby="partners-heading">
      <div className="container">
        <div className="partners-head">
          <div>
            <p className="eyebrow">WITH SUPPORT FROM</p>
            <h2 id="partners-heading" className="partners-title">
              Funders &amp; knowledge partners
            </h2>
          </div>
          <p className="partners-note">Recognising organisations publicly listed by DEAFOP.</p>
        </div>

        <ul className="partners-grid">
          {partners.map((partner) => (
            <li key={partner.name}>
              <a className="partner-card" href={partner.href} target="_blank" rel="noreferrer">
                <span className="partner-card__logo">
                  <img src={partner.logo} alt="" loading="lazy" />
                </span>
                <span className="partner-card__name">{partner.name}</span>
                <span className="partner-card__ext" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
