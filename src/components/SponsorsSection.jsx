import { ExternalLink, Star } from 'lucide-react'
import { partners } from '../data/partners'
import CobraCoralPattern from './CobraCoralPattern'
import './SponsorsSection.css'

function SponsorsSection() {
  return (
    <section className="sponsors-section">
      <CobraCoralPattern variant="scales" position="left" opacity={0.06} />
      <CobraCoralPattern variant="diagonal" position="right" opacity={0.05} />

      <div className="container">
        <div className="sponsors-section__header">
          <div className="sponsors-section__badge">
            <Star size={16} />
            <span>Parceiros Oficiais</span>
          </div>
          <h2 className="sponsors-section__title">
            Quem apoia o <span>Beberibe 1285</span>
          </h2>
          <p className="sponsors-section__subtitle">
            Empresas que acreditam no maior podcast do Santa Cruz
          </p>
        </div>

        <div className="sponsors-grid">
          {partners.map((partner, index) => (
            <a
              key={partner.id}
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="sponsor-card"
              style={{
                '--sponsor-color': partner.color,
                '--animation-delay': `${index * 100}ms`
              }}
            >
              <div className="sponsor-card__scales">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="scale" />
                ))}
              </div>

              <div className={`sponsor-card__logo ${partner.invertLogo ? 'sponsor-card__logo--invert' : ''}`}>
                <img src={partner.logo} alt={partner.name} />
              </div>

              <div className="sponsor-card__info">
                <h3 className="sponsor-card__name">{partner.name}</h3>
                <p className="sponsor-card__description">{partner.description}</p>
              </div>

              <div className="sponsor-card__cta">
                <span>Conhecer</span>
                <ExternalLink size={14} />
              </div>

              <div className="sponsor-card__hover-bg" />
            </a>
          ))}
        </div>

        <div className="sponsors-section__divider">
          <div className="snake-pattern">
            <span className="snake-segment snake-segment--black" />
            <span className="snake-segment snake-segment--white" />
            <span className="snake-segment snake-segment--red" />
            <span className="snake-segment snake-segment--white" />
            <span className="snake-segment snake-segment--black" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default SponsorsSection
