import Sidebar from '../components/Sidebar.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Icon from '../components/Icon.jsx'
import { projects } from '../data/mock.js'

export default function Dashboard() {
  return (
    <div className="shell">
      <Sidebar>
        <button className="nav-item active">
          <Icon name="reports" size={19} />
          <span className="nav-label">Все модели</span>
          <Icon name="arrow" size={16} />
        </button>
      </Sidebar>

      <main className="shell-main">
        <div className="dash-wrap">
          <header className="dash-head">
            <div>
              <h1 className="page-title">Проекты</h1>
              <p className="page-sub">
                {projects.length} финансовых модели · последнее изменение сегодня
              </p>
            </div>
            <button className="btn btn-blue">
              <Icon name="plus" size={18} strokeWidth={2.4} />
              Новый проект
            </button>
          </header>

          <div className="project-list">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
