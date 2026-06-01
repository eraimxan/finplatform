import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Stars from '../components/Stars.jsx'
import CashFlowChart from '../components/CashFlowChart.jsx'
import { templates, exportFormats } from '../data/mock.js'

const miniCashflow = [
  { year: 2026, value: -9 },
  { year: 2027, value: -2 },
  { year: 2028, value: 5 },
  { year: 2029, value: 9 },
  { year: 2030, value: 12 },
]

const orbitIcons = [
  { name: 'sales', x: '-6%', y: '8%', delay: '0s' },
  { name: 'finance', x: '92%', y: '2%', delay: '0.6s' },
  { name: 'charts', x: '96%', y: '64%', delay: '1.2s' },
  { name: 'staff', x: '-9%', y: '70%', delay: '0.9s' },
]

const planningFeatures = [
  { t: 'Сезонность', d: 'Помесячные коэффициенты спроса по каждому продукту' },
  { t: 'Количество', d: 'Натуральные объёмы продаж с планом роста по годам' },
  { t: 'Периодичность', d: 'Гибкий шаг расчёта: месяц, квартал или год' },
  { t: 'Налоговые режимы', d: 'ОСН, УСН, ЕСХН и режимы для ИП — из коробки' },
]

const liveMetrics = [
  { label: 'NPV', value: '+14 820 000 ₸', cls: 'pos' },
  { label: 'IRR', value: '38,4 %', cls: 'pos' },
  { label: 'PI', value: '1,74', cls: 'pos' },
  { label: 'PP', value: '2 г. 4 мес.', cls: '' },
  { label: 'DPP', value: '3 г. 1 мес.', cls: '' },
]

export default function Landing() {
  const navigate = useNavigate()
  const go = () => navigate('/dashboard')

  return (
    <div className="landing">
      <div className="bg-mesh" />
      <div className="bg-grid" />

      <nav className="nav">
        <span className="wordmark">
          Finmodel<span className="dot">.</span>
        </span>
        <div className="nav-right">
          <a className="nav-link" href="#solutions">
            Решения
          </a>
          <a className="nav-link" href="#pricing">
            Цены
          </a>
          <button className="btn btn-ghost" onClick={go}>
            Войти
          </button>
        </div>
      </nav>

      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <div className="hero-left">
          <span className="eyebrow" style={{ animation: 'rise 0.6s ease 0.05s both' }}>
            <span className="eyebrow-dot" /> Финансовое моделирование без таблиц
          </span>

          <h1 className="hero-title" style={{ animation: 'rise 0.7s ease 0.12s both' }}>
            Онлайн платформа для <span className="accent">финансового планирования</span>
          </h1>

          <p className="hero-sub" style={{ animation: 'rise 0.7s ease 0.2s both' }}>
            Постройте профессиональную финансовую модель проекта за минуты — без формул и
            бухгалтера.
            <br />
            NPV, IRR, окупаемость и отчёты считаются автоматически.
          </p>

          <form
            className="hero-cta"
            style={{ animation: 'rise 0.7s ease 0.28s both' }}
            onSubmit={(e) => {
              e.preventDefault()
              go()
            }}
          >
            <input className="input hero-email" type="email" placeholder="Ваш e-mail" />
            <button className="btn btn-blue btn-lg" type="submit">
              Попробовать
            </button>
          </form>

          <p className="cta-note" style={{ animation: 'rise 0.7s ease 0.34s both' }}>
            <Icon name="check" size={15} strokeWidth={2.6} className="pos" /> Бесплатные расчёты
            <span className="sep">·</span>
            <Icon name="check" size={15} strokeWidth={2.6} className="pos" /> Никаких банковских
            карт
          </p>

          <div className="rating" style={{ animation: 'rise 0.7s ease 0.42s both' }}>
            <Stars size={20} />
            <span className="rating-text">
              Основано на <strong>1 000+</strong> отзывах
            </span>
          </div>
        </div>

        <div className="hero-right" style={{ animation: 'rise 0.8s ease 0.3s both' }}>
          <div className="device-stage">
            <div className="device floaty-device">
              <div className="device-bar">
                <span className="dot-r" />
                <span className="dot-y" />
                <span className="dot-g" />
                <span className="device-url">app.finmodel.online/dashboard</span>
              </div>
              <div className="device-screen">
                <div className="mini-side">
                  <div className="mini-logo">
                    Finmodel<span className="dot">.</span>
                  </div>
                  <div className="mini-nav active" />
                  <div className="mini-nav" />
                  <div className="mini-nav" />
                  <div className="mini-nav" />
                </div>
                <div className="mini-main">
                  <div className="mini-h" />
                  <div className="mini-kpis">
                    <div className="mini-kpi">
                      <span className="mk-label">NPV</span>
                      <span className="mk-val pos num">+14,8 млн</span>
                    </div>
                    <div className="mini-kpi">
                      <span className="mk-label">IRR</span>
                      <span className="mk-val pos num">38,4%</span>
                    </div>
                    <div className="mini-kpi">
                      <span className="mk-label">PI</span>
                      <span className="mk-val pos num">1,74</span>
                    </div>
                  </div>
                  <div className="mini-chart-card">
                    <CashFlowChart data={miniCashflow} height={92} compact />
                  </div>
                </div>
              </div>
            </div>

            <div className="green-badge floaty">
              <span className="badge-num">15</span>
              <span className="badge-min">МИН</span>
              <span className="badge-text">на создание расчётов</span>
            </div>

            {orbitIcons.map((o) => (
              <span
                key={o.name}
                className="orbit-icon floaty"
                style={{ left: o.x, top: o.y, animationDelay: o.delay }}
              >
                <Icon name={o.name} size={22} />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TRUST STRIP ---------------- */}
      <div className="trust-strip">
        <div className="trust-inner">
          <span className="trust-stat">
            <strong className="num">1 000+</strong> моделей построено
          </span>
          <span className="trust-dot" />
          <span className="trust-stat">
            <strong className="num">15</strong> минут на расчёт
          </span>
          <span className="trust-dot" />
          <span className="trust-stat">
            <strong className="num">3</strong> формата экспорта
          </span>
          <span className="trust-dot" />
          <span className="trust-stat">
            <strong className="num">9</strong> разделов модели
          </span>
        </div>
      </div>

      {/* ---------------- SOLUTIONS / TEMPLATES ---------------- */}
      <section className="section" id="solutions">
        <div className="section-inner">
          <header className="sec-head">
            <span className="kicker">Библиотека шаблонов</span>
            <h2 className="sec-title">Используйте готовые решения</h2>
            <p className="sec-sub">
              Стартуйте с проверенной модели под вашу отрасль и подстройте параметры под свой
              проект.
            </p>
          </header>

          <div className="template-grid">
            {templates.map((t, i) => (
              <button
                key={t.id}
                className="template-card"
                onClick={go}
                style={{ animation: `rise 0.5s ease ${0.05 * i}s both` }}
              >
                <span className="tpl-icon">
                  <Icon name={t.icon} size={22} />
                </span>
                <span className="tpl-tag">{t.tag}</span>
                <h3 className="tpl-name">{t.name}</h3>
                <span className="tpl-meta num">{t.meta}</span>
                <span className="tpl-go">
                  Открыть шаблон <Icon name="arrow" size={15} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PLANNING FEATURES ---------------- */}
      <section className="section section-tint">
        <div className="section-inner feature-split">
          <div className="feature-text">
            <span className="kicker">Точность в деталях</span>
            <h2 className="sec-title left">Всё для точных расчётов</h2>
            <p className="sec-sub left">
              Управляйте денежным потоком так же гибко, как в большой финансовой модели — но в
              понятном интерфейсе.
            </p>
            <ul className="feature-list">
              {planningFeatures.map((f) => (
                <li key={f.t}>
                  <span className="feat-check">
                    <Icon name="check" size={14} strokeWidth={2.8} />
                  </span>
                  <div>
                    <strong>{f.t}</strong>
                    <span>{f.d}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="metrics-card">
            <div className="metrics-top">
              <span className="metrics-title">Итог по проекту</span>
              <span className="status-pill ok">Окупается</span>
            </div>
            <ul className="metrics-list">
              {liveMetrics.map((m) => (
                <li key={m.label}>
                  <span className="m-label">{m.label}</span>
                  <span className={`m-value num ${m.cls}`}>{m.value}</span>
                </li>
              ))}
            </ul>
            <div className="metrics-chart">
              <CashFlowChart data={miniCashflow} height={110} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- EXPORT FORMATS ---------------- */}
      <section className="section" id="export">
        <div className="section-inner">
          <header className="sec-head">
            <span className="kicker">Готовые документы</span>
            <h2 className="sec-title">Выгружайте отчёты в один клик</h2>
            <p className="sec-sub">
              Финмодель собирает форматированные документы для банка, инвестора и внутренней
              работы.
            </p>
          </header>

          <div className="export-row">
            {exportFormats.map((f, i) => (
              <div
                key={f.ext}
                className={`doc-card tone-${f.tone}`}
                style={{ animation: `rise 0.55s ease ${0.08 * i}s both` }}
              >
                <div className="doc-paper">
                  <span className="doc-ext">.{f.ext}</span>
                  <span className="doc-lines">
                    <i style={{ width: '90%' }} />
                    <i style={{ width: '70%' }} />
                    <i style={{ width: '80%' }} />
                    <i style={{ width: '55%' }} />
                  </span>
                </div>
                <h3 className="doc-name">{f.name}</h3>
                <p className="doc-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CLOSING CTA ---------------- */}
      <section className="cta-band" id="pricing">
        <div className="cta-band-inner">
          <h2 className="cta-band-title">Постройте модель за 15 минут</h2>
          <p className="cta-band-sub">
            Первый проект — бесплатно. Откройте платные разделы по мере необходимости, от 599 ₸.
          </p>
          <form
            className="hero-cta cta-band-form"
            onSubmit={(e) => {
              e.preventDefault()
              go()
            }}
          >
            <input className="input hero-email" type="email" placeholder="Ваш e-mail" />
            <button className="btn btn-green btn-lg" type="submit">
              Попробовать бесплатно
            </button>
          </form>
          <p className="cta-note light">
            <Icon name="check" size={15} strokeWidth={2.6} /> Без банковской карты
            <span className="sep">·</span>
            <Icon name="check" size={15} strokeWidth={2.6} /> Доступ сразу
          </p>
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="wordmark">
              Finmodel<span className="dot">.</span>
            </span>
            <p>Онлайн платформа для финансового планирования проектов.</p>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <span className="fc-title">Продукт</span>
              <a href="#solutions">Решения</a>
              <a href="#export">Экспорт</a>
              <a href="#pricing">Цены</a>
            </div>
            <div className="footer-col">
              <span className="fc-title">Компания</span>
              <a href="#">О нас</a>
              <a href="#">Контакты</a>
              <a href="#">Поддержка</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">© 2026 Finmodel · ООО «Айтиллект»</div>
      </footer>
    </div>
  )
}
