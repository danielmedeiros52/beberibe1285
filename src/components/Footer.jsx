import { Link } from 'react-router-dom'
import { Instagram, Twitter, Youtube, Facebook, Music, Mail } from 'lucide-react'
import CoralDivider from './CoralDivider'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <CoralDivider variant="full" />

      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src="/logo.png" alt="Beberibe 1285" className="footer-logo-img" />
            <span>Beberibe <span className="footer-logo-highlight">1285</span></span>
          </Link>
          <p className="footer-slogan">Tricolor, sua casa e aqui!</p>
          <p className="footer-description">
            O maior podcast dedicado exclusivamente ao Santa Cruz Futebol Clube.
            Analises, noticias e muito amor pelo Mais Querido.
          </p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h4>Navegacao</h4>
          <Link to="/">Inicio</Link>
          <Link to="/episodios">Episodios</Link>
          <Link to="/loja">Loja</Link>
          <Link to="/sobre">Nossa Historia</Link>
          <Link to="/parceiros">Parceiros</Link>
        </div>

        {/* Plataformas */}
        <div className="footer-links">
          <h4>Ouca em</h4>
          <a href="https://open.spotify.com/show/1xbd6Gfk8xiL6YpYdpQL3k" target="_blank" rel="noopener noreferrer">
            Spotify
          </a>
          <a href="https://www.youtube.com/channel/UCf_YXI8oEnbnfmLu3HOHenQ" target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          <a href="https://www.tiktok.com/@beberibe1285" target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
          <a href="https://podcasts.apple.com/" target="_blank" rel="noopener noreferrer">
            Apple Podcasts
          </a>
        </div>

        {/* Redes Sociais */}
        <div className="footer-social">
          <h4>Redes Sociais</h4>
          <div className="social-icons">
            <a
              href="https://www.youtube.com/channel/UCf_YXI8oEnbnfmLu3HOHenQ"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <Youtube size={20} />
            </a>
            <a
              href="https://www.instagram.com/podcastbeberibe1285/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://twitter.com/podbeberibe1285"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
            <a
              href="https://www.facebook.com/PodcastBeberibe1285/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://open.spotify.com/show/1xbd6Gfk8xiL6YpYdpQL3k"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spotify"
            >
              <Music size={20} />
            </a>
          </div>

          {/* Newsletter mini */}
          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <form className="newsletter-mini" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Seu e-mail" aria-label="E-mail para newsletter" />
              <button type="submit" aria-label="Inscrever-se">
                <Mail size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <CoralDivider variant="simple" />
        <div className="footer-bottom-content">
          <p>&copy; 2026 Podcast Beberibe 1285. O Preto, o Branco e o Vermelho.</p>
          <p className="footer-credits">
            Feito com amor pelo Santa Cruz FC
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
