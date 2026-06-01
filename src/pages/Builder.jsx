import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import Icon from '../components/Icon.jsx'
import LockedSection from '../components/LockedSection.jsx'
import { builderSections } from '../data/mock.js'
import SalesForm from '../sections/SalesForm.jsx'
import CostForm from '../sections/CostForm.jsx'
import SummarySection from '../sections/SummarySection.jsx'

export default function Builder() {
  const navigate = useNavigate()
  const [activeId, setActiveId] = useState('sales')
  const active = builderSections.find((s) => s.id === activeId)

  function renderSection() {
    if (active.locked) return <LockedSection section={active} />
    switch (active.id) {
      case 'sales':
        return <SalesForm />
      case 'cost':
        return <CostForm />
      case 'summary':
        return <SummarySection />
      default:
        return <LockedSection section={active} />
    }
  }

  return (
    <div className="shell">
      <Sidebar
        top={
          <button className="back-btn" onClick={() => navigate('/dashboard')}>
            <span style={{ fontSize: 16 }}>←</span> Назад в меню
          </button>
        }
      >
        {builderSections.map((s) => (
          <button
            key={s.id}
            className={`nav-item ${s.id === activeId ? 'active' : ''}`}
            onClick={() => setActiveId(s.id)}
          >
            <Icon name={s.icon} size={19} />
            <span className="nav-label">{s.label}</span>
            {s.locked && <Icon name="lock" size={15} className="lock-mini" />}
          </button>
        ))}
      </Sidebar>

      <main className="shell-main">
        <div className="builder-wrap">
          <header className="builder-head">
            <div className="builder-crumb">
              Модель «Сеть кофеен «Тёплый угол»» <span className="muted">/</span>{' '}
              <strong>{active.label}</strong>
            </div>
            <div className="builder-actions">
              <button className="btn btn-ghost">Сохранить черновик</button>
              <button className="btn btn-blue">Пересчитать модель</button>
            </div>
          </header>

          <div className="section-stage">{renderSection()}</div>
        </div>
      </main>
    </div>
  )
}
