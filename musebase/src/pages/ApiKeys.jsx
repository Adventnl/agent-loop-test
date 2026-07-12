import { Link } from 'react-router-dom';
import { PageHeader } from '../components/Layout';

export default function ApiKeysPage() {
  const apiKeys = [
    { id: '1', name: 'Production API', key: 'sk_live_abc123...', created: '2026-06-15', permissions: 'read, write', status: 'active' },
    { id: '2', name: 'Development', key: 'sk_dev_def456...', created: '2026-07-01', permissions: 'read, write', status: 'active' },
    { id: '3', name: 'Webhook Endpoint', key: 'sk_webh_ghi789...', created: '2026-06-20', permissions: 'read', status: 'active' },
    { id: '4', name: 'Legacy Key', key: 'sk_old_jkl012...', created: '2025-01-10', permissions: 'read', status: 'inactive' },
  ];

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <PageHeader
              title="API Keys"
              subtitle="Manage API keys for programmatic access to your models"
            />

            <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-24)' }}>
              <div className="card">
                <h3 className="text-heading-sm mb-16">API Stats</h3>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Active Keys</p>
                  <h3 className="text-body">3</h3>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Total Requests</p>
                  <h3 className="text-body">13,039</h3>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Rate Limit</p>
                  <h3 className="text-body">10,000/hr</h3>
                </div>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Create API Key</h3>
                <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-12)' }}>
                  <input
                    type="text"
                    placeholder="Key name"
                    className="input"
                  />
                  <select className="select">
                    <option>Select permissions</option>
                    <option>Read only</option>
                    <option>Read & Write</option>
                    <option>Admin</option>
                  </select>
                  <button type="submit" className="btn btn--primary">
                    Create Key
                  </button>
                </form>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Quick Actions</h3>
                <div className="flex flex-col" style={{ gap: 'var(--spacing-8)' }}>
                  <button className="btn btn--ghost w-100">
                    Regenerate All
                  </button>
                  <button className="btn btn--ghost w-100">
                    View Usage
                  </button>
                  <button className="btn btn--ghost w-100">
                    Export List
                  </button>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-heading-sm mb-16">API Keys</h3>
              <div className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Key</th>
                    <th>Permissions</th>
                    <th>Created</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {apiKeys.map((key) => (
                    <tr key={key.id}>
                      <td>{key.name}</td>
                      <td>
                        <code style={{
                          background: 'rgba(0, 0, 0, 0.05)',
                          padding: '4px 8px',
                          borderRadius: 'var(--radius-buttons)',
                          fontSize: 'var(--text-caption)'
                        }}>
                          {key.key}
                        </code>
                      </td>
                      <td>{key.permissions}</td>
                      <td>{key.created}</td>
                      <td>
                        <span className={`pill pill--${key.status === 'active' ? 'blue' : ''}`} style={{ fontSize: 'var(--text-caption)' }}>
                          {key.status}
                        </span>
                      </td>
                      <td>
                        <div className="flex" style={{ gap: 'var(--spacing-8)' }}>
                          <button className="btn btn--text">Reveal</button>
                          <button className="btn btn--text">Regenerate</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}