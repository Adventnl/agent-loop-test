import { Link } from 'react-router-dom';
import { PageHeader, StatusBadge } from '../components/Layout';

export default function DeploymentsPage() {
  const deployments = [
    { id: '1', model: 'image-classifier-v2', version: '2.3.1', status: 'active', endpoint: 'https://api.musebase.ai/v1/classify', requests: 1245, uptime: '99.8%' },
    { id: '2', model: 'text-summarizer', version: '1.0.0', status: 'active', endpoint: 'https://api.musebase.ai/v1/summarize', requests: 3421, uptime: '99.9%' },
    { id: '3', model: 'recommendation-engine', version: '3.1.2', status: 'deployed', endpoint: 'https://api.musebase.ai/v1/recommend', requests: 5678, uptime: '99.7%' },
    { id: '4', model: 'object-detection', version: '2.0.0', status: 'inactive', endpoint: 'https://api.musebase.ai/v1/detect', requests: 892, uptime: '98.5%' },
    { id: '5', model: 'sentiment-analyzer', version: '1.2.3', status: 'active', endpoint: 'https://api.musebase.ai/v1/sentiment', requests: 2103, uptime: '99.9%' },
  ];

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <PageHeader
              title="Deployments"
              subtitle="Monitor and manage your model deployments"
            />

            <div className="grid grid-cols-4" style={{ gap: 'var(--spacing-24)' }}>
              <div className="card">
                <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Active</p>
                <h2 className="text-heading">4</h2>
              </div>
              <div className="card">
                <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Total Requests</p>
                <h2 className="text-heading">13,039</h2>
              </div>
              <div className="card">
                <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Avg Uptime</p>
                <h2 className="text-heading">99.7%</h2>
              </div>
              <div className="card">
                <p className="text-caption" style={{ color: 'var(--color-stone)' }}>API Keys</p>
                <h2 className="text-heading">12</h2>
              </div>
            </div>

            <div className="card">
              <div className="table">
                <thead>
                  <tr>
                    <th>Model</th>
                    <th>Status</th>
                    <th>Endpoint</th>
                    <th>Requests</th>
                    <th>Uptime</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {deployments.map((deployment) => (
                    <tr key={deployment.id}>
                      <td>
                        <Link to={`/deployments/${deployment.id}`} className="nav-link" style={{
                          fontWeight: 'var(--font-weight-semibold)',
                          color: 'var(--color-ink-black)'
                        }}>
                          {deployment.model}
                        </Link>
                        <br />
                        <span className="text-caption" style={{ color: 'var(--color-stone)' }}>
                          v{deployment.version}
                        </span>
                      </td>
                      <td>
                        <StatusBadge status={deployment.status} />
                      </td>
                      <td>
                        <code style={{
                          background: 'rgba(0, 0, 0, 0.05)',
                          padding: '4px 8px',
                          borderRadius: 'var(--radius-buttons)',
                          fontSize: 'var(--text-caption)'
                        }}>
                          {deployment.endpoint}
                        </code>
                      </td>
                      <td>{deployment.requests.toLocaleString()}</td>
                      <td>{deployment.uptime}</td>
                      <td>
                        <Link to={`/deployments/${deployment.id}`} className="btn btn--text">
                          Manage
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </div>
            </div>

            <button className="btn btn--primary">
              Deploy New Model
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}