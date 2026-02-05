import { Link } from 'react-router-dom'
import {
  Play,
  Youtube,
  ArrowRight,
  Heart,
  Users,
  Headphones,
  Trophy,
  Calendar,
  Copy,
  Check,
  Instagram,
  Twitter,
  Music,
  Facebook
} from 'lucide-react'
import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import EpisodeCard from '../components/EpisodeCard'
import CoralDivider from '../components/CoralDivider'
import CobraCoralPattern from '../components/CobraCoralPattern'
import SponsorHighlight from '../components/SponsorHighlight'
import SponsorsSection from '../components/SponsorsSection'
import { products } from '../data/products'
import { episodes } from '../data/episodes'
import { getFeaturedPartners } from '../data/partners'
import './Home.css'

function Home({ onAddToCart }) {
  const featuredProducts = products.slice(0, 3)
  const latestEpisodes = episodes.slice(0, 3)
  const featuredPartners = getFeaturedPartners()
  const mainSponsor = featuredPartners[0]

  const [pixCopied, setPixCopied] = useState(false)

  const handleCopyPix = () => {
    navigator.clipboard.writeText('42.089.289/0001-07')
    setPixCopied(true)
    setTimeout(() => setPixCopied(false), 2000)
  }

  return (
    <main className="home">
      {/* Hero Section */}
      <section className="hero">
        <CobraCoralPattern variant="scales" position="left" opacity={0.03} />
        <CobraCoralPattern variant="rings" position="right" opacity={0.04} />
        <div className="hero__content">
          <span className="hero__badge">
            <Trophy size={16} />
            O maior podcast do Santa Cruz
          </span>

          <h1 className="hero__title">
            Tricolor,
            <span className="hero__title-highlight"> sua casa e aqui!</span>
          </h1>

          <p className="hero__description">
            O Podcast Beberibe 1285 e o maior canal dedicado exclusivamente ao
            Santa Cruz Futebol Clube. Analises, noticias e muito amor pelo Mais Querido.
          </p>

          <div className="hero__buttons">
            <a
              href="https://www.youtube.com/channel/UCf_YXI8oEnbnfmLu3HOHenQ"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <Youtube size={20} />
              Assistir no YouTube
            </a>
            <a
              href="https://www.youtube.com/c/PODCASTBEBERIBE1285/join"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <Heart size={20} />
              Seja Membro
            </a>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">705+</span>
              <span className="hero__stat-label">Episodios</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-number">100+</span>
              <span className="hero__stat-label">Membros</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-number">20K+</span>
              <span className="hero__stat-label">Ouvintes</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-container">
            <div className="hero__coral-pattern">
              <div className="coral-ring coral-ring--1"></div>
              <div className="coral-ring coral-ring--2"></div>
              <div className="coral-ring coral-ring--3"></div>
            </div>
            <img
              src="/logo.png"
              alt="Podcast Beberibe 1285"
              className="hero__logo"
            />
          </div>
          <div className="hero__slogan">
            <span className="hero__slogan-black">O Preto,</span>
            <span className="hero__slogan-white"> o Branco</span>
            <span className="hero__slogan-red"> e o Vermelho.</span>
          </div>
        </div>
      </section>

      <CoralDivider variant="snake" className="coral-divider--margin-md" />

      {/* Match Widget */}
      <section className="match-section">
        <div className="match-widget">
          <div className="match-widget__header">
            <Calendar size={18} />
            <span>Proximo Jogo</span>
          </div>
          <div className="match-widget__content">
            <div className="match-widget__team">
              <img src="/teams/santa-cruz.png" alt="Santa Cruz" />
              <span>Santa Cruz</span>
            </div>
            <div className="match-widget__vs">
              <span className="match-widget__date">05 Fev - 16:30</span>
              <span className="match-widget__time">Campeonato PE</span>
            </div>
            <div className="match-widget__team">
              <img src="/teams/decisao.png" alt="Decisao" />
              <span>Decisao</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsor Highlight */}
      {mainSponsor && (
        <div className="container">
          <SponsorHighlight
            sponsor={mainSponsor}
            videoId="pfPiiXll9FY"
            videoTitle="SAF CORAL MAIS UMA VEZ EM MEIO A POLEMICA"
          />
        </div>
      )}

      {/* Latest Episodes */}
      <section className="section section--episodes">
        <CobraCoralPattern variant="wave" position="right" opacity={0.04} />
        <div className="container">
          <div className="section__header">
            <div>
              <h2 className="section__title">
                <Headphones size={28} />
                Ultimos Episodios
              </h2>
              <p className="section__subtitle">Acompanhe nossas conversas mais recentes</p>
            </div>
            <Link to="/episodios" className="section__link">
              Ver todos <ArrowRight size={18} />
            </Link>
          </div>

          <div className="episodes-list">
            {latestEpisodes.map(episode => (
              <EpisodeCard key={episode.id} episode={episode} />
            ))}
          </div>
        </div>
      </section>

      <CoralDivider variant="scales" className="coral-divider--margin-md" />

      {/* Social Stats Section */}
      <section className="social-section">
        <div className="container">
          <h2 className="social-section__title">Faca parte dessa torcida!</h2>

          <div className="social-grid">
            <a
              href="https://www.youtube.com/channel/UCf_YXI8oEnbnfmLu3HOHenQ"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card social-card--youtube"
            >
              <Youtube size={32} />
              <span className="social-card__number">4,4K+</span>
              <span className="social-card__label">YouTube</span>
            </a>

            <a
              href="https://open.spotify.com/show/1xbd6Gfk8xiL6YpYdpQL3k"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card social-card--spotify"
            >
              <Music size={32} />
              <span className="social-card__number">20K+</span>
              <span className="social-card__label">Spotify</span>
            </a>

            <a
              href="https://www.instagram.com/podcastbeberibe1285/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card social-card--instagram"
            >
              <Instagram size={32} />
              <span className="social-card__number">1,2K+</span>
              <span className="social-card__label">Instagram</span>
            </a>

            <a
              href="https://www.tiktok.com/@beberibe1285"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card social-card--tiktok"
            >
              <Play size={32} />
              <span className="social-card__number">16K+</span>
              <span className="social-card__label">TikTok</span>
            </a>

            <a
              href="https://twitter.com/podbeberibe1285"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card social-card--twitter"
            >
              <Twitter size={32} />
              <span className="social-card__number">2,3K+</span>
              <span className="social-card__label">Twitter</span>
            </a>

            <a
              href="https://www.facebook.com/PodcastBeberibe1285/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card social-card--facebook"
            >
              <Facebook size={32} />
              <span className="social-card__number">590+</span>
              <span className="social-card__label">Facebook</span>
            </a>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section section--alt section--products">
        <CobraCoralPattern variant="diagonal" position="left" opacity={0.03} />
        <div className="container">
          <div className="section__header">
            <div>
              <h2 className="section__title">Nossa Loja</h2>
              <p className="section__subtitle">Produtos exclusivos do Beberibe 1285</p>
            </div>
            <Link to="/loja" className="section__link">
              Ver todos <ArrowRight size={18} />
            </Link>
          </div>

          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      <CoralDivider variant="gradient" className="coral-divider--margin-md" />

      {/* About Preview */}
      <section className="about-preview">
        <CobraCoralPattern variant="rings" position="left" opacity={0.03} />
        <div className="container">
          <div className="about-preview__content">
            <div className="about-preview__text">
              <h2>Nossa Historia</h2>
              <p>
                O Podcast Beberibe 1285 surgiu em 18/07/2020, idealizado por torcedores
                apaixonados pelo Santa Cruz Futebol Clube que tambem sao entusiastas
                da comunicacao audiovisual.
              </p>
              <p>
                Como torcedores do Santa Cruz sentiamos a necessidade de uma midia
                que falasse exclusivamente do Clube, que tratasse o Mais Querido
                com a grandeza, a seriedade e o amor que lhe sao devidos.
              </p>
              <Link to="/sobre" className="btn btn--primary">
                <Users size={20} />
                Conheca nossa historia
              </Link>
            </div>

            <div className="about-preview__stats">
              <div className="about-stat">
                <span className="about-stat__number">100+</span>
                <span className="about-stat__label">Membros no YouTube</span>
              </div>
              <a
                href="https://www.youtube.com/c/PODCASTBEBERIBE1285/join"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <Heart size={20} />
                Torne-se Membro
              </a>
            </div>
          </div>
        </div>
      </section>

      <CoralDivider variant="snake" className="coral-divider--margin-lg" />

      {/* Sponsors Section - Prominent */}
      <SponsorsSection />

      {/* Support Section */}
      <section className="support-section">
        <div className="container">
          <div className="support-card">
            <div className="support-card__content">
              <h2>Apoie o Beberibe 1285</h2>
              <p>
                Contribua via PIX e ajude a manter o maior podcast do Santa Cruz no ar!
                Sua ajuda faz a diferenca.
              </p>

              <div className="pix-box">
                <span className="pix-box__label">Chave PIX (CNPJ):</span>
                <div className="pix-box__key">
                  <code>42.089.289/0001-07</code>
                  <button
                    className="pix-box__copy"
                    onClick={handleCopyPix}
                    aria-label="Copiar chave PIX"
                  >
                    {pixCopied ? <Check size={18} /> : <Copy size={18} />}
                    {pixCopied ? 'Copiado!' : 'Copiar'}
                  </button>
                </div>
              </div>
            </div>

            <div className="support-card__qr">
              <img src="/qr-pix.png" alt="QR Code PIX" />
              <span>Escaneie para doar</span>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

export default Home
