import { formatMoney, formatPercent } from '../data/mock.js'

// Renders the NPV / IRR / PI / PP / DPP column for a project.
// Positive metrics are green; "не окупается" payback values are red.
export default function KpiBlock({ kpis, currency }) {
  const paysOff = kpis.paysOff
  const npvClass = kpis.npv >= 0 ? 'pos' : 'neg'

  const rows = [
    { label: 'NPV', value: formatMoney(kpis.npv, currency), cls: npvClass },
    { label: 'IRR', value: formatPercent(kpis.irr), cls: paysOff ? 'pos' : 'neg' },
    { label: 'PI', value: kpis.pi.toLocaleString('ru-RU', { minimumFractionDigits: 2 }), cls: kpis.pi >= 1 ? 'pos' : 'neg' },
    { label: 'PP', value: kpis.pp, cls: paysOff ? '' : 'neg' },
    { label: 'DPP', value: kpis.dpp, cls: paysOff ? '' : 'neg' },
  ]

  return (
    <div className="kpi-block">
      <div className="col-title">Ключевые показатели</div>
      <ul className="kpi-list">
        {rows.map((r) => (
          <li key={r.label} className="kpi-row">
            <span className="kpi-label">{r.label}</span>
            <span className={`kpi-value num ${r.cls}`}>{r.value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
