import { Link, useParams } from 'react-router-dom';
import { PageHeader, StatusBadge } from '../components/Layout';

export default function ModelVersionsPage() {
  const { id } = useParams();

  const versions = [
    { version: '2.3.1', date: '2026-07-10', changes: 'Improved accuracy by 2%, fixed memory leak', size: '45MB' },
    { version: '2.3.0', date: '2026-07-08', changes: 'Added new classes, optimized inference', size: '44MB' },
    { version: '2.2.1', date: '2026-07-05', changes: 'Bug fix for edge cases', size: '43MB' },
    { version: '2.2.0', date: '2026-07-01', changes: 'Major performance improvements', size: '42MB' },
    { version: '2.1.0', date: '2026-06-28', changes: 'New training pipeline', size: '40MB' },
    { version: '2.0.0', date: '2026-06-25', changes: 'Initial production release', size: '38MB' },
  ];

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <PageHeader
              title="Model Versions"
              subtitle="Track all versions of your model with changelogs and metrics"
            />

            <div className="card">
              <div className="table">
                <thead>
                  <tr>
                    <th>Version</th>
                    <th>Date</th>
                    <th>Changes</th>
                    <th>Size</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {versions.map((version, idx) => (
                    <tr key={idx}>
                      <td>
                        <span className="pill" style={{
                          background: 'var(--color-marigold)',
                          color: 'var(--color-ink-black)'
                        }}>
                          v{version.version}
                        </span>
                      </td>
                      <td>{version.date}</td>
                      <td>{version.changes}</td>
                      <td>{version.size}</td>
                      <td>
                        <Link to={`/models/${id}/versions/${version.version}`} className="btn btn--text">
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </div>
            </div>

            <button className="btn btn--primary">
              Create New Version
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}