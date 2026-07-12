import { Link } from 'react-router-dom';
import { PageHeader, FeatureCard, StatusBadge } from '../components/Layout';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="hero__title text-display">
            Manage your models with confidence
          </h1>
          <p className="hero__subtitle text-heading-lg" style={{ color: 'var(--color-graphite)' }}>
            Deploy, monitor, and scale your machine learning models from a single dashboard
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary">Get Started</button>
            <button className="btn btn--ghost">Watch Demo</button>
          </div>
        </div>
      </section>

      {/* Model Dashboard Preview */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-24)' }}>
            <div className="card">
              <div className="mb-24">
                <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Total Models</p>
                <h2 className="text-heading">42</h2>
              </div>
              <div className="mb-24">
                <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Active Deployments</p>
                <h3 className="text-body">8</h3>
              </div>
              <div className="mb-24">
                <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Team Members</p>
                <h3 className="text-body">6</h3>
              </div>
            </div>
            <div className="card">
              <h3 className="text-heading-sm mb-16">Recent Activity</h3>
              <div className="mb-16">
                <span className="pill mb-8">model-v2</span>
                <p className="text-body-sm mb-4">Model deployed to production</p>
                <p className="text-caption" style={{ color: 'var(--color-stone)' }}>2 hours ago</p>
              </div>
              <div className="mb-16">
                <span className="pill mb-8">training-run-3</span>
                <p className="text-body-sm mb-4">Training completed successfully</p>
                <p className="text-caption" style={{ color: 'var(--color-stone)' }}>4 hours ago</p>
              </div>
            </div>
            <div className="card">
              <h3 className="text-heading-sm mb-16">Quick Actions</h3>
              <Link to="/models/new" className="btn btn--primary w-100 mb-16">
                Create New Model
              </Link>
              <Link to="/deployments" className="btn btn--ghost w-100 mb-16">
                View Deployments
              </Link>
              <Link to="/team" className="btn btn--ghost w-100">
                Manage Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ backgroundColor: 'var(--color-sky-tint)' }}>
        <div className="container">
          <PageHeader
            title="All your models in one place"
            subtitle="Version control, deployment management, and monitoring built right in"
          />
          <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-24)' }}>
            <div className="card">
              <h3 className="text-heading-sm mb-12">Model Versions</h3>
              <p className="text-body mb-16" style={{ color: 'var(--color-graphite)' }}>
                Track every version of your models with detailed changelogs and metadata.
              </p>
              <Link to="/models" className="btn btn--text">
                Browse Models →
              </Link>
            </div>
            <div className="card">
              <h3 className="text-heading-sm mb-12">Deployments</h3>
              <p className="text-body mb-16" style={{ color: 'var(--color-graphite)' }}>
                Deploy models to production with one click and manage scaling automatically.
              </p>
              <Link to="/deployments" className="btn btn--text">
                View Deployments →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section">
        <div className="container">
          <PageHeader
            title="Collaborate with your team"
            subtitle="Invite team members and assign roles to control access to your models"
          />
          <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-24)' }}>
            <div className="card">
              <div className="flex mb-16" style={{ alignItems: 'center', gap: 'var(--spacing-12)' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-pills)',
                  background: 'var(--color-marigold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-ink-black)',
                  fontWeight: 'var(--font-weight-semibold)'
                }}>
                  JD
                </div>
                <div>
                  <p className="text-body-sm font-semibold">Jane Doe</p>
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>ML Engineer</p>
                </div>
              </div>
              <p className="text-body-sm" style={{ color: 'var(--color-graphite)' }}>
                Deploying production models and managing scaling policies
              </p>
            </div>
            <div className="card">
              <div className="flex mb-16" style={{ alignItems: 'center', gap: 'var(--spacing-12)' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-pills)',
                  background: 'var(--color-coral)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-pure-white)',
                  fontWeight: 'var(--font-weight-semibold)'
                }}>
                  MS
                </div>
                <div>
                  <p className="text-body-sm font-semibold">Mike Smith</p>
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Data Scientist</p>
                </div>
              </div>
              <p className="text-body-sm" style={{ color: 'var(--color-graphite)' }}>
                Training models and managing datasets
              </p>
            </div>
            <div className="card">
              <div className="flex mb-16" style={{ alignItems: 'center', gap: 'var(--spacing-12)' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-pills)',
                  background: 'var(--color-signal-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-pure-white)',
                  fontWeight: 'var(--font-weight-semibold)'
                }}>
                  AL
                </div>
                <div>
                  <p className="text-body-sm font-semibold">Alex Lee</p>
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>MLOps</p>
                </div>
              </div>
              <p className="text-body-sm" style={{ color: 'var(--color-graphite)' }}>
                Monitoring deployments and managing infrastructure
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}