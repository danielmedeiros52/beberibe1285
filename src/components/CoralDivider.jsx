import './CoralDivider.css'

function CoralDivider({ variant = 'default', className = '', icon = null }) {
  // Variante snake usa estrutura diferente com escamas
  if (variant === 'snake') {
    return (
      <div className={`coral-divider coral-divider--snake ${className}`}>
        <div className="coral-divider__snake-body">
          {/* Segmentos da cobra coral: PRETO, BRANCO, VERMELHO */}
          <div className="snake-segment snake-segment--black">
            <div className="snake-scales">
              {[...Array(8)].map((_, i) => <span key={i} className="scale" />)}
            </div>
          </div>
          <div className="snake-segment snake-segment--white">
            <div className="snake-scales">
              {[...Array(4)].map((_, i) => <span key={i} className="scale" />)}
            </div>
          </div>
          <div className="snake-segment snake-segment--red">
            <div className="snake-scales">
              {[...Array(8)].map((_, i) => <span key={i} className="scale" />)}
            </div>
          </div>
          <div className="snake-segment snake-segment--white">
            <div className="snake-scales">
              {[...Array(4)].map((_, i) => <span key={i} className="scale" />)}
            </div>
          </div>
          <div className="snake-segment snake-segment--black">
            <div className="snake-scales">
              {[...Array(8)].map((_, i) => <span key={i} className="scale" />)}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Variante scales - padrão de escamas simplificado
  if (variant === 'scales') {
    return (
      <div className={`coral-divider coral-divider--scales ${className}`}>
        <div className="coral-divider__scales-row">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="scale-item" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`coral-divider coral-divider--${variant} ${className}`}>
      {variant === 'icon' && icon && (
        <>
          <div className="coral-divider__line">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="coral-divider__icon">{icon}</div>
          <div className="coral-divider__line">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </>
      )}
      {variant !== 'icon' && (
        <div className="coral-divider__line">
          <span></span>
          <span></span>
          <span></span>
        </div>
      )}
    </div>
  )
}

export default CoralDivider
