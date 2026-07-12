import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

export function Layout({ children }) {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Models', path: '/models' },
    { name: 'Deployments', path: '/deployments' },
    { name: 'Team', path: '/team' },
    { name: 'Monitoring', path: '/monitoring' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'API Keys', path: '/api-keys' },
    { name: 'Settings', path: '/settings' },
  ];

  return (
    <div className="layout">
      <nav className="navbar" style={{ boxShadow: 'var(--shadow-nav)' }}>
        <div className="container flex" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" className="navbar__logo" style={{
            fontSize: 'var(--text-heading-sm)',
            fontWeight: 'var(--font-weight-semibold)',
            textDecoration: 'none',
            color: 'var(--color-ink-black)'
          }}>
            MuseBase
          </Link>
          <div className="flex" style={{ gap: 'var(--spacing-8)' }}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'nav-link--active' : ''}`}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="flex" style={{ gap: 'var(--spacing-16)', alignItems: 'center' }}>
            <button className="btn btn--ghost" style={{ padding: '6px 12px' }}>
              Invite
            </button>
            <div className="pill" style={{
              background: 'var(--color-notion-blue)',
              color: 'var(--color-pure-white)',
              fontSize: 'var(--text-caption)'
            }}>
              Team A
            </div>
          </div>
        </div>
      </nav>
      <main style={{ flex: 1 }}>
        {children}
      </main>
      <footer className="mt-80" style={{
        textAlign: 'center',
        padding: 'var(--spacing-32)',
        color: 'rgba(0, 0, 0, 0.60)',
        fontSize: 'var(--text-caption)'
      }}>
        <p>&copy; {new Date().getFullYear()} MuseBase. All rights reserved.</p>
      </footer>
    </div>
  );
}

export function PageHeader({ title, subtitle }) {
  return (
    <div className="container mb-40">
      <h1 className="text-heading" style={{ marginBottom: 'var(--spacing-12)' }}>{title}</h1>
      {subtitle && (
        <p className="text-body" style={{ color: 'var(--color-graphite)', maxWidth: '600px' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function FeatureCard({ title, description, children, accentColor = 'var(--color-marigold)' }) {
  return (
    <div className="card" style={{
      borderLeft: '4px solid ' + accentColor
    }}>
      <h3 className="text-heading-sm" style={{ marginBottom: 'var(--spacing-12)' }}>{title}</h3>
      {description && (
        <p className="text-body" style={{ color: 'var(--color-graphite)', marginBottom: 'var(--spacing-16)' }}>
          {description}
        </p>
      )}
      {children}
    </div>
  );
}

export function StatusBadge({ status }) {
  const statusConfig = {
    active: { label: 'Active', class: 'status-active' },
    inactive: { label: 'Inactive', class: 'status-inactive' },
    building: { label: 'Building', class: 'status-building' },
    deployed: { label: 'Deployed', class: 'status-active' },
    training: { label: 'Training', class: 'status-building' },
    archived: { label: 'Archived', class: 'status-inactive' },
  };

  const config = statusConfig[status] || { label: status, class: 'status-active' };

  return (
    <span className={`status-pill ${config.class}`}>
      {config.label}
    </span>
  );
}