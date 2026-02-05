import { ExternalLink, Mail, Handshake } from 'lucide-react'
import CoralDivider from '../components/CoralDivider'
import { partners } from '../data/partners'
import './Partners.css'

function Partners() {
  return (
    <main className="partners-page">
      {/* Hero */}
      <section className="partners-hero">
        <div className="container">
          <h1>Nossos Parceiros</h1>
          <p>
            Conheca as empresas que acreditam no Podcast Beberibe 1285 e apoiam
            o maior conteudo dedicado ao Santa Cruz Futebol Clube.
          </p>
        </div>
      </section>

      <CoralDivider variant="dots" />

      {/* Partners List */}
      <section className="partners-list">
        <div className="container">
          {partners.map((partner, index) => (
            <article
              key={partner.id}
              className={`partner-feature ${index % 2 === 1 ? 'partner-feature--reverse' : ''}`}
              style={{ '--partner-color': partner.color }}
            >
              <div className="partner-feature__logo">
                <img src={partner.logo} alt={partner.name} />
              </div>

              <div className="partner-feature__content">
                <div className="partner-feature__header">
                  {partner.featured && (
                    <span className="partner-feature__badge">Parceiro Destaque</span>
                  )}
                  <h2>{partner.name}</h2>
                </div>

                <p>{partner.description}</p>

                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="partner-feature__link"
                >
                  Visitar site
                  <ExternalLink size={18} />
                </a>
              </div>

              {/* Video embed if available */}
              {partner.youtubePlaylistId && (
                <div className="partner-feature__video">
                  <iframe
                    src={`https://www.youtube.com/embed/videoseries?list=${partner.youtubePlaylistId}`}
                    title={`Videos com ${partner.name}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <CoralDivider variant="gradient" className="coral-divider--margin-lg" />

      {/* Become a Partner CTA */}
      <section className="become-partner">
        <div className="container">
          <div className="become-partner__card">
            <Handshake size={48} className="become-partner__icon" />
            <h2>Seja um Parceiro</h2>
            <p>
              Quer associar sua marca ao maior podcast do Santa Cruz Futebol Clube?
              Entre em contato conosco e descubra como podemos trabalhar juntos!
            </p>

            <div className="become-partner__benefits">
              <div className="benefit">
                <span className="benefit__number">20K+</span>
                <span className="benefit__label">Ouvintes mensais</span>
              </div>
              <div className="benefit">
                <span className="benefit__number">705+</span>
                <span className="benefit__label">Episodios</span>
              </div>
              <div className="benefit">
                <span className="benefit__number">40K+</span>
                <span className="benefit__label">Seguidores totais</span>
              </div>
            </div>

            <a
              href="mailto:contato@beberibe1285.com.br"
              className="become-partner__cta"
            >
              <Mail size={20} />
              Entrar em contato
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Partners
