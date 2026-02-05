import { Play, Clock, Calendar, Youtube, Music } from 'lucide-react'
import './EpisodeCard.css'

function EpisodeCard({ episode }) {
  return (
    <div className="episode-card">
      <a
        href={episode.youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="episode-image"
      >
        <img src={episode.thumbnail} alt={episode.title} />
        <div className="play-btn">
          <Play fill="#fff" />
        </div>
        <span className="episode-image__overlay">
          <Youtube size={24} />
          Assistir no YouTube
        </span>
      </a>

      <div className="episode-info">
        <span className="episode-number">Episodio {episode.number}</span>
        <h3 className="episode-title">{episode.title}</h3>
        <p className="episode-description">{episode.description}</p>

        <div className="episode-meta">
          <span className="meta-item">
            <Calendar size={14} />
            {episode.date}
          </span>
          <span className="meta-item">
            <Clock size={14} />
            {episode.duration}
          </span>
        </div>

        <div className="episode-links">
          <a
            href={episode.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="episode-link episode-link--youtube"
          >
            <Youtube size={18} />
            YouTube
          </a>
          <a
            href={episode.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="episode-link episode-link--spotify"
          >
            <Music size={18} />
            Spotify
          </a>
        </div>
      </div>
    </div>
  )
}

export default EpisodeCard
