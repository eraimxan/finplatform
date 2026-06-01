import CashFlowChart from '../components/CashFlowChart.jsx'
import { projects, formatMoney, formatPercent } from '../data/mock.js'

const p = projects[0]

export default function SummarySection() {
  const metrics = [
    { label: 'NPV', value: formatMoney(p.kpis.npv, p.currency), cls: 'pos' },
    { label: 'IRR', value: formatPercent(p.kpis.irr), cls: 'pos' },
    { label: 'PI', value: p.kpis.pi.toLocaleString('ru-RU', { minimumFractionDigits: 2 }), cls: 'pos' },
    { label: 'Срок окупаемости', value: p.kpis.pp, cls: '' },
    { label: 'Дисконт. окупаемость', value: p.kpis.dpp, cls: '' },
    { label: 'Ставка дисконтирования', value: formatPercent(p.source.discountRate), cls: '' },
  ]

  return (
    <div className="form-panel">
      <div className="panel-head">
        <div>
          <h2 className="section-title">Резюме проекта</h2>
          <p className="section-desc">Итоговые показатели модели «{p.name}».</p>
        </div>
        <span className="section-tag open">Раздел открыт</span>
      </div>

      <div className="summary-grid">
        {metrics.map((m) => (
          <div className="summary-tile" key={m.label}>
            <span className="summary-label">{m.label}</span>
            <span className={`summary-value num ${m.cls}`}>{m.value}</span>
          </div>
        ))}
      </div>

      <div className="summary-chart-card">
        <div className="col-title">Чистый денежный поток по годам</div>
        <CashFlowChart data={p.cashflow} height={220} />
      </div>
    </div>
  )
}
