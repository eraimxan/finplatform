import Icon from './Icon.jsx'

// Paywall card shown for locked builder sections.
export default function LockedSection({ section }) {
  const bullets = [
    'Полный доступ к разделу «' + section.label + '»',
    'Автоматический пересчёт модели и отчётов',
    'Экспорт в Excel и PDF без ограничений',
  ]

  return (
    <div className="locked-wrap">
      <div className="locked-card">
        <div className="locked-badge">
          <Icon name="lock" size={22} />
        </div>
        <p className="locked-eyebrow">Раздел заблокирован</p>
        <div className="locked-price num">
          599 <span className="cur">₸</span>
        </div>
        <p className="locked-sub">Разовая оплата за раздел «{section.label}»</p>

        <ul className="locked-bullets">
          {bullets.map((b) => (
            <li key={b}>
              <span className="bullet-check">
                <Icon name="check" size={14} strokeWidth={2.6} />
              </span>
              {b}
            </li>
          ))}
        </ul>

        <button className="btn btn-green btn-lg locked-cta">Перейти к оплате</button>
        <p className="locked-foot">Безопасная оплата · Доступ открывается мгновенно</p>
      </div>
    </div>
  )
}
