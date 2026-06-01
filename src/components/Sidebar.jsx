import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { USER_EMAIL } from '../data/mock.js'

// Shared sidebar shell. `children` renders the nav body
// (varies between Dashboard and Builder).
export default function Sidebar({ children, top }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <button className="hamburger" aria-label="Меню">
          <span />
          <span />
          <span />
        </button>
        <Link to="/" className="wordmark">
          Finmodel<span className="dot">.</span>
        </Link>
      </div>

      {top}
      <div className="sidebar-divider" />

      <nav className="sidebar-nav">{children}</nav>

      <div className="sidebar-footer">
        <button className="report-link">
          <Icon name="bug" size={16} />
          Сообщить об ошибке
        </button>
        <span className="user-email">{USER_EMAIL}</span>
      </div>
    </aside>
  )
}
