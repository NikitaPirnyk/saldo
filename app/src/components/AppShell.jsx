import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import logo from '../assets/logo-full.png';
import Icon from './Icon.jsx';
import { Avatar, Toast } from './ui.jsx';
import { useFinance } from '../context/FinanceContext.jsx';

const NAV = [
  { to: '/', label: 'Обзор', icon: 'home', end: true },
  { to: '/operations', label: 'Операции', icon: 'list' },
  { to: '/analytics', label: 'Аналитика', icon: 'chart' },
  { to: '/categories', label: 'Категории', icon: 'grid' }
];

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Боковая навигация">
      <Link to="/" className="sidebar-logo" aria-label="Сальдо - на главную">
        <img src={logo} alt="Сальдо" />
      </Link>
      <nav className="sidebar-nav">
        {NAV.map(item => (
          <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => 'side-link' + (isActive ? ' is-active' : '')}>
            <Icon name={item.icon} size={22} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-rule" />
      <Link to="/operations/new" className="btn btn-primary sidebar-add">
        <Icon name="plus" size={20} stroke={2.1} />
        <span>Добавить операцию</span>
      </Link>
      <div className="sidebar-profile">
        <Avatar size={36} />
        <div>
          <strong>Анна</strong>
          <span>Личный профиль</span>
        </div>
      </div>
    </aside>
  );
}

function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Мобильная навигация">
      <NavLink to="/" end className={({ isActive }) => 'bottom-link' + (isActive ? ' is-active' : '')}>
        <Icon name="home" size={22} /><span>Обзор</span>
      </NavLink>
      <NavLink to="/operations" className={({ isActive }) => 'bottom-link' + (isActive ? ' is-active' : '')}>
        <Icon name="list" size={22} /><span>Операции</span>
      </NavLink>
      <Link to="/operations/new" className="bottom-add" aria-label="Добавить операцию"><Icon name="plus" size={20} stroke={2.1} /></Link>
      <NavLink to="/analytics" className={({ isActive }) => 'bottom-link' + (isActive ? ' is-active' : '')}>
        <Icon name="chart" size={22} /><span>Аналитика</span>
      </NavLink>
    </nav>
  );
}

export default function AppShell() {
  const { toast, dismissToast } = useFinance();
  const location = useLocation();
  const isInner = /^\/operations\/(new|[^/]+(\/edit)?)$/.test(location.pathname);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [location.pathname]);
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Перейти к содержимому</a>
      <Sidebar />
      <div className="app-main-wrap">
        {!isInner && (
          <div className="mobile-topbar">
            <Link to="/categories" className="mobile-topbar__link"><Icon name="grid" size={16} />Категории</Link>
            <Avatar size={36} />
          </div>
        )}
        <main id="main-content" className="main-content" tabIndex={-1}>
          <div className="route-stage" key={location.key}><Outlet /></div>
        </main>
      </div>
      <BottomNav />
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
