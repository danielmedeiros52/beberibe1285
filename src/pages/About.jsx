import { Heart, Calendar, Users, Headphones, Music, Play, Trophy, Target, Mic } from 'lucide-react'
import CoralDivider from '../components/CoralDivider'
import './About.css'

function About() {
  const timeline = [
    { year: '2020', title: 'O Inicio', description: 'Podcast Beberibe 1285 nasce em 18 de julho, idealizado por torcedores apaixonados.' },
    { year: '2021', title: 'Crescimento', description: 'Migracao para o YouTube e expansao do publico tricolor.' },
    { year: '2022', title: 'Consolidacao', description: 'Nos tornamos o maior podcast dedicado exclusivamente ao Santa Cruz.' },
    { year: '2023', title: 'Comunidade', description: 'Lancamento do programa de membros e fortalecimento da comunidade.' },
    { year: '2024', title: 'Expansao', description: 'Novos formatos de conteudo e parcerias estrategicas.' },
    { year: '2025', title: 'Presente', description: '705+ episodios e uma comunidade apaixonada pelo Mais Querido.' },
  ]

  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <span className="about-badge">
            <Trophy size={16} />
            Desde 18 de Julho de 2020
          </span>
          <h1>
            Nossa <span className="highlight">Historia</span>
          </h1>
          <p>O maior podcast dedicado exclusivamente ao Santa Cruz Futebol Clube</p>
        </div>
      </section>

      <CoralDivider variant="dots" />

      {/* Story */}
      <section className="about-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <h2>O Preto, o Branco e o Vermelho</h2>
              <p>
                O Podcast Beberibe 1285 surgiu em <strong>18 de julho de 2020</strong>, idealizado por
                torcedores apaixonados pelo Santa Cruz Futebol Clube que tambem sao entusiastas da
                comunicacao audiovisual.
              </p>
              <p>
                Como torcedores do Santa Cruz, sentiamos a necessidade de uma midia que falasse
                exclusivamente do Clube, que tratasse o <strong>Mais Querido</strong> com a grandeza,
                a seriedade e o amor que lhe sao devidos.
              </p>
              <p>
                Com o tempo, migramos das plataformas de podcasts para o canal do YouTube e nos tornamos
                atualmente o <strong>maior Podcast dedicado exclusivamente ao Santa Cruz Futebol Clube</strong>.
              </p>
            </div>

            <div className="story-visual">
              <div className="tricolor-badge">
                <div className="badge-rings">
                  <div className="ring ring--red"></div>
                  <div className="ring ring--white"></div>
                  <div className="ring ring--black"></div>
                </div>
                <div className="badge-content">
                  <Mic size={32} />
                  <span className="badge-text">TRICOLOR</span>
                  <span className="badge-subtext">sua casa e aqui!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CoralDivider variant="simple" className="coral-divider--margin-md" />

      {/* Mission */}
      <section className="about-mission">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <Target size={32} />
              <h3>Nossa Missao</h3>
              <p>
                Levar informacao de qualidade, analises aprofundadas e muito amor pelo Santa Cruz
                para torcedores de todo o Brasil e do mundo.
              </p>
            </div>
            <div className="mission-card">
              <Heart size={32} />
              <h3>Nossa Paixao</h3>
              <p>
                O Santa Cruz Futebol Clube e mais que um time - e uma tradicao, uma familia,
                uma paixao que nos une e nos move todos os dias.
              </p>
            </div>
            <div className="mission-card">
              <Users size={32} />
              <h3>Nossa Comunidade</h3>
              <p>
                Construimos uma comunidade de torcedores engajados que compartilham
                alegrias, tristezas e a esperanca de dias melhores para o Mais Querido.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="about-timeline">
        <div className="container">
          <h2>Nossa Trajetoria</h2>
          <div className="timeline">
            {timeline.map((item) => (
              <div key={item.year} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CoralDivider variant="gradient" className="coral-divider--margin-md" />

      {/* Stats */}
      <section className="about-stats">
        <div className="container">
          <h2>Numeros que nos orgulham</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <Calendar size={28} />
              <span className="stat-number">2020</span>
              <span className="stat-label">Ano de fundacao</span>
            </div>
            <div className="stat-card">
              <Headphones size={28} />
              <span className="stat-number">705+</span>
              <span className="stat-label">Episodios produzidos</span>
            </div>
            <div className="stat-card">
              <Play size={28} />
              <span className="stat-number">4,4K+</span>
              <span className="stat-label">Inscritos no YouTube</span>
            </div>
            <div className="stat-card">
              <Music size={28} />
              <span className="stat-number">20K+</span>
              <span className="stat-label">Ouvintes no Spotify</span>
            </div>
            <div className="stat-card">
              <Users size={28} />
              <span className="stat-number">100+</span>
              <span className="stat-label">Membros</span>
            </div>
            <div className="stat-card">
              <Heart size={28} />
              <span className="stat-number">40K+</span>
              <span className="stat-label">Seguidores totais</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-card">
            <Heart size={48} className="cta-icon" />
            <h2>Apoie o Beberibe 1285</h2>
            <p>Sua contribuicao ajuda a manter o maior podcast do Santa Cruz no ar!</p>

            <div className="pix-box">
              <span className="pix-label">Chave PIX (CNPJ):</span>
              <code className="pix-key">42.089.289/0001-07</code>
            </div>

            <a
              href="https://www.youtube.com/c/PODCASTBEBERIBE1285/join"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn"
            >
              <Heart size={20} />
              Torne-se Membro
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About
