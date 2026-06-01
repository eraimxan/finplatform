import { useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import KpiBlock from './KpiBlock.jsx'
import CashFlowChart from './CashFlowChart.jsx'
import { formatMoney, formatPercent } from '../data/mock.js'

// One dashboard project card: header row + 3-column body.
export default function ProjectCard({ project, index = 0 }) {
  const navigate = useNavigate()
  const { source } = project

  const sourceRows = [
    { label: 'Год начала', value: source.startYear },
    { label: 'Период расчёта', value: source.period },
    { label: 'Стартовый капитал', value: formatMoney(source.capital, project.currency) },
    { label: 'Налогообложение', value: source.taxScheme },
    { label: 'Ставка дисконтирования', value: formatPercent(source.discountRate) },
  ]

  return (
    <article className="project-card" style={{ animation: `rise 0.5s ease ${index * 0.08}s both` }}>
      <header className="project-head">
        <button className="to-calc" onClick={() => navigate('/builder')}>
          К расчётам <span className="chev">»</span>
        </button>
        <div className="project-title">
          <span className="currency-chip">
            <Icon name="currency" size={18} />
          </span>
          <h3>{project.name}</h3>
        </div>
        <div className="project-actions">
          <button className="icon-btn" title="Скачать" aria-label="Скачать">
            <Icon name="download" size={18} />
          </button>
          <button className="icon-btn" title="Поделиться" aria-label="Поделиться">
            <Icon name="share" size={18} />
          </button>
          <button className="icon-btn danger" title="Удалить" aria-label="Удалить">
            <Icon name="trash" size={18} />
          </button>
        </div>
      </header>

      <div className="project-body">
        <KpiBlock kpis={project.kpis} currency={project.currency} />

        <div className="source-block">
          <div className="col-title">Исходные данные</div>
          <ul className="source-list">
            {sourceRows.map((r) => (
              <li key={r.label} className="source-row">
                <span className="source-label">{r.label}</span>
                <span className="source-value num">{r.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="chart-block">
          <div className="col-title">
            Денежный поток
            <span className={`status-pill ${project.kpis.paysOff ? 'ok' : 'bad'}`}>
              {project.kpis.paysOff ? 'Окупается' : 'Не окупается'}
            </span>
          </div>
          <CashFlowChart data={project.cashflow} height={150} />
        </div>
      </div>
    </article>
  )
}
