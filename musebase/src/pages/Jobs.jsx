import { Link } from 'react-router-dom';
import { PageHeader, StatusBadge } from '../components/Layout';

export default function JobsPage() {
  const jobs = [
    { id: '1', name: 'training-run-3', model: 'text-summarizer', status: 'completed', duration: '2h 15m', startTime: '2026-07-10 02:00', owner: 'Jane Doe' },
    { id: '2', name: 'deployment-image-classifier', model: 'image-classifier-v2', status: 'completed', duration: '15m', startTime: '2026-07-10 01:00', owner: 'Alex Lee' },
    { id: '3', name: 'evaluation-benchmark', model: 'sentiment-analyzer', status: 'running', duration: '45m', startTime: '2026-07-10 00:30', owner: 'Mike Smith' },
    { id: '4', name: 'data-pipeline-customer', model: 'N/A', status: 'completed', duration: '1h 30m', startTime: '2026-07-09 22:00', owner: 'Sarah Chen' },
    { id: '5', name: 'training-run-2', model: 'image-classifier-v2', status: 'failed', duration: '1h 45m', startTime: '2026-07-09 01:00', owner: 'Jane Doe' },
  ];

  const statusMap = {
    completed: 'active',
    running: 'building',
    failed: 'inactive',
    pending: 'active'
  };

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <PageHeader
              title="Jobs"
              subtitle="View and manage training runs, deployments, and scheduled jobs"
            />

            <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-24)' }}>
              <div className="card">
                <h3 className="text-heading-sm mb-16">Job Stats</h3>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Running</p>
                  <h3 className="text-body">1</h3>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Completed</p>
                  <h3 className="text-body">3</h3>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Failed</p>
                  <h3 className="text-body">1</h3>
                </div>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Recent Jobs</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)' }}>
                  {jobs.slice(0, 3).map((job) => (
                    <div key={job.id} className="card" style={{ borderLeft: '3px solid var(--color-notion-blue)', marginBottom: 'var(--spacing-8)' }}>
                      <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <p className="text-body-sm" style={{ fontWeight: 'var(--font-weight-semibold)' }}>{job.name}</p>
                          <p className="text-caption" style={{ color: 'var(--color-stone)' }}>
                            {job.model} • {job.startTime}
                          </p>
                        </div>
                        <StatusBadge status={statusMap[job.status]} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Quick Actions</h3>
                <div className="flex flex-col" style={{ gap: 'var(--spacing-8)' }}>
                  <button className="btn btn--primary">
                    Start Training
                  </button>
                  <button className="btn btn--ghost">
                    Deploy Model
                  </button>
                  <button className="btn btn--ghost">
                    View History
                  </button>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-heading-sm mb-16">All Jobs</h3>
              <div className="table">
                <thead>
                  <tr>
                    <th>Job Name</th>
                    <th>Model</th>
                    <th>Status</th>
                    <th>Duration</th>
                    <th>Started</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => (
                    <tr key={job.id}>
                      <td>
                        <Link to={`/jobs/${job.id}`} className="nav-link" style={{
                          fontWeight: 'var(--font-weight-semibold)',
                          color: 'var(--color-ink-black)'
                        }}>
                          {job.name}
                        </Link>
                      </td>
                      <td>{job.model}</td>
                      <td>
                        <StatusBadge status={statusMap[job.status]} />
                      </td>
                      <td>{job.duration}</td>
                      <td>{job.startTime}</td>
                      <td>
                        <Link to={`/jobs/${job.id}`} className="btn btn--text">
                          View
                        </Link>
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