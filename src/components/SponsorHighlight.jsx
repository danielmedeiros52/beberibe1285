import { ExternalLink, Play } from 'lucide-react'
import './SponsorHighlight.css'

function SponsorHighlight({ sponsor, videoId, videoTitle }) {
  return (
    <section
      className="sponsor-highlight"
      style={{ '--sponsor-color': sponsor.color }}
    >
      <div className="sponsor-highlight__container">
        <div className="sponsor-highlight__header">
          <span className="sponsor-highlight__badge">Apresentado por</span>
          <a
            href={sponsor.website}
            target="_blank"
            rel="noopener noreferrer"
            className="sponsor-highlight__brand"
          >
            <img src={sponsor.logo} alt={sponsor.name} />
            <span>{sponsor.name}</span>
            <ExternalLink size={16} />
          </a>
        </div>

        <div className="sponsor-highlight__content">
          <div className="sponsor-highlight__video">
            {videoId ? (
              <iframe
                src={`https://www.youtube.com/embed/${videoId}`}
                title={videoTitle || 'Video em destaque'}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="sponsor-highlight__placeholder">
                <Play size={48} />
                <span>Video em breve</span>
              </div>
            )}
          </div>

          <div className="sponsor-highlight__info">
            <h3>{videoTitle || 'Ultima Live'}</h3>
            <p>{sponsor.description}</p>
            <a
              href={sponsor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="sponsor-highlight__cta"
            >
              Conheca o {sponsor.name}
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SponsorHighlight
