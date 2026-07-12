import { Link } from 'react-router-dom';
import { PageHeader, StatusBadge } from '../components/Layout';

export default function ModelsPage() {
  const models = [
    { id: '1', name: 'image-classifier-v2', version: '2.3.1', status: 'deployed', lastTrained: '2026-07-10', owner: 'Jane Doe' },
    { id: '2', name: 'text-summarizer', version: '1.0.0', status: 'active', lastTrained: '2026-07-08', owner: 'Mike Smith' },
    { id: '3', name: 'recommendation-engine', version: '3.1.2', status: 'deployed', lastTrained: '2026-07-05', owner: 'Alex Lee' },
    { id: '4', name: 'speech-recognition', version: '1.5.0', status: 'building', lastTrained: '2026-07-01', owner: 'Jane Doe' },
    { id: '5', name: 'object-detection', version: '2.0.0', status: 'inactive', lastTrained: '2026-06-28', owner: 'Mike Smith' },
    { id: '6', name: 'sentiment-analyzer', version: '1.2.3', status: 'active', lastTrained: '2026-06-25', owner: 'Alex Lee' },
  ];

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)', marginBottom: 'var(--spacing-40)' }}>
            <PageHeader
              title="Model Library"
              subtitle="Browse, search, and manage all your machine learning models"
            />
            <div className="flex" style={{ gap: 'var(--spacing-16)', flexWrap: 'wrap' }}>
              <button className="btn btn--primary">
                Create New Model
              </button>
              <button className="btn btn--ghost">
                Import Model
              </button>
              <button className="btn btn--ghost">
                Export All
              </button>
            </div>
          </div>

          <div className="card">
            <div className="table">
              <thead>
                <tr>
                  <th>Model Name</th>
                  <th>Version</th>
                  <th>Status</th>
                  <th>Last Trained</th>
                  <th>Owner</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {models.map((model) => (
                  <tr key={model.id}>
                    <td>
                      <Link to={`/models/${model.id}`} className="nav-link" style={{
                        fontWeight: 'var(--font-weight-semibold)',
                        color: 'var(--color-ink-black)'
                      }}>
                        {model.name}
                      </Link>
                    </td>
                    <td>{model.version}</td>
                    <td>
                      <StatusBadge status={model.status} />
                    </td>
                    <td>{model.lastTrained}</td>
                    <td>{model.owner}</td>
                    <td>
                      <Link to={`/models/${model.id}`} className="btn btn--text">
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}