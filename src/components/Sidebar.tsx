import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const navItems = [
  { path: '/', icon: '📊', label: '仪表盘' },
  { path: '/plan', icon: '📅', label: '学习计划' },
  { path: '/course', icon: '📺', label: '课程学习' },
  { path: '/words', icon: '📚', label: '背单词' },
  { path: '/grammar', icon: '✏️', label: '语法学习' },
  { path: '/listening', icon: '🎧', label: '听力训练' },
  { path: '/speaking', icon: '🎤', label: '口语练习' },
  { path: '/settings', icon: '⚙️', label: '设置' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="app-title">日本語</h1>
        <p className="app-subtitle">N2学习助手</p>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : ''}`
            }
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="streak-display">
          <span className="streak-icon">🔥</span>
          <span className="streak-count">0</span>
          <span className="streak-label">天连续学习</span>
        </div>
      </div>
    </aside>
  );
}
