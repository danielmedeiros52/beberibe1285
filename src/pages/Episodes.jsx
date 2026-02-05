import { Search, Youtube, Music, Radio, Headphones } from 'lucide-react'
import { useState } from 'react'
import EpisodeCard from '../components/EpisodeCard'
import CoralDivider from '../components/CoralDivider'
import { episodes } from '../data/episodes'
import './Episodes.css'

function Episodes() {
  const [searchTerm, setSearchTerm] = useState('')
  const [platform, setPlatform] = useState('all')

  const filteredEpisodes = episodes.filter(episode =>
    episode.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    episode.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <main className="episodes-page">
      {/* Header */}
      <section className="episodes-hero">
        <div className="container">
          <h1>Episodios</h1>
          <p>Explore mais de 705 episodios do maior podcast do Santa Cruz</p>

          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Buscar episodios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Buscar episodios"
            />
          </div>

          {/* Platform Filter */}
          <div className="platform-filter">
            <button
              className={`filter-btn ${platform === 'all' ? 'active' : ''}`}
              onClick={() => setPlatform('all')}
            >
              Todos
            </button>
            <button
              className={`filter-btn ${platform === 'youtube' ? 'active' : ''}`}
              onClick={() => setPlatform('youtube')}
            >
              <Youtube size={16} />
              YouTube
            </button>
            <button
              className={`filter-btn ${platform === 'spotify' ? 'active' : ''}`}
              onClick={() => setPlatform('spotify')}
            >
              <Music size={16} />
              Spotify
            </button>
          </div>
        </div>
      </section>

      <CoralDivider variant="simple" />

      {/* Episodes List */}
      <section className="episodes-content">
        <div className="container">
          <div className="episodes-info">
            <span>{filteredEpisodes.length} episodios encontrados</span>
          </div>

          <div className="episodes-list">
            {filteredEpisodes.map(episode => (
              <EpisodeCard key={episode.id} episode={episode} />
            ))}
          </div>

          {filteredEpisodes.length === 0 && (
            <div className="no-results">
              <Headphones size={48} />
              <p>Nenhum episodio encontrado para "{searchTerm}"</p>
              <button
                className="clear-search"
                onClick={() => setSearchTerm('')}
              >
                Limpar busca
              </button>
            </div>
          )}
        </div>
      </section>

      <CoralDivider variant="gradient" className="coral-divider--margin-md" />

      {/* Listen Platforms */}
      <section className="listen-platforms">
        <div className="container">
          <h2>Onde ouvir</h2>
          <p>Escolha sua plataforma favorita</p>

          <div className="platforms">
            <a
              href="https://open.spotify.com/show/1xbd6Gfk8xiL6YpYdpQL3k"
              className="platform-card platform-card--spotify"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Music size={32} />
              <span>Spotify</span>
            </a>

            <a
              href="https://www.youtube.com/channel/UCf_YXI8oEnbnfmLu3HOHenQ"
              className="platform-card platform-card--youtube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Youtube size={32} />
              <span>YouTube</span>
            </a>

            <a
              href="https://podcasts.apple.com/"
              className="platform-card platform-card--apple"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Radio size={32} />
              <span>Apple Podcasts</span>
            </a>

            <a
              href="https://www.tiktok.com/@beberibe1285"
              className="platform-card platform-card--tiktok"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Headphones size={32} />
              <span>TikTok</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Episodes
