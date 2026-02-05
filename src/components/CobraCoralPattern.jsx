import './CobraCoralPattern.css'

/**
 * CobraCoralPattern - Elemento decorativo de escamas da cobra coral
 * Usado como marca d'água e elemento de fundo para criar profundidade
 */
function CobraCoralPattern({
  variant = 'scales',
  position = 'right',
  opacity = 0.05,
  className = ''
}) {
  return (
    <div
      className={`cobra-pattern cobra-pattern--${variant} cobra-pattern--${position} ${className}`}
      style={{ '--pattern-opacity': opacity }}
      aria-hidden="true"
    >
      {variant === 'scales' && (
        <div className="cobra-pattern__scales">
          {/* Escamas em padrão hexagonal */}
          {[...Array(24)].map((_, i) => (
            <div key={i} className="scale" />
          ))}
        </div>
      )}

      {variant === 'rings' && (
        <div className="cobra-pattern__rings">
          {/* Anéis da cobra coral - PRETO, BRANCO, VERMELHO, BRANCO, PRETO */}
          <div className="ring ring--black" />
          <div className="ring ring--white" />
          <div className="ring ring--red" />
          <div className="ring ring--white" />
          <div className="ring ring--black" />
        </div>
      )}

      {variant === 'wave' && (
        <svg
          className="cobra-pattern__wave"
          viewBox="0 0 400 200"
          preserveAspectRatio="none"
        >
          {/* Corpo ondulado da cobra - PRETO, BRANCO, VERMELHO */}
          <path
            className="wave-path wave-path--black"
            d="M0,100 Q50,50 100,100 T200,100 T300,100 T400,100"
          />
          <path
            className="wave-path wave-path--white"
            d="M0,100 Q50,50 100,100 T200,100 T300,100 T400,100"
          />
          <path
            className="wave-path wave-path--red"
            d="M0,100 Q50,50 100,100 T200,100 T300,100 T400,100"
          />
        </svg>
      )}

      {variant === 'diagonal' && (
        <div className="cobra-pattern__diagonal">
          {/* Faixas diagonais da cobra coral - PRETO, BRANCO, VERMELHO, BRANCO, PRETO */}
          <div className="diagonal-band diagonal-band--black" />
          <div className="diagonal-band diagonal-band--white" />
          <div className="diagonal-band diagonal-band--red" />
          <div className="diagonal-band diagonal-band--white" />
          <div className="diagonal-band diagonal-band--black" />
        </div>
      )}
    </div>
  )
}

export default CobraCoralPattern
