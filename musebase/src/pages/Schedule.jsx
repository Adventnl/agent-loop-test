import { PageHeader } from '../components/Layout';

export default function SchedulePage() {
  const jobs = [
    { id: '1', name: 'Training - image-classifier-v3', schedule: 'Daily at 2:00 AM', nextRun: 'Tomorrow', status: 'active' },
    { id: '2', name: 'Evaluation - text-model-benchmark', schedule: 'Weekly on Mon', nextRun: 'Tomorrow', status: 'active' },
    { id: '3', name: 'Data Refresh - customer-data', schedule: 'Daily at 1:00 AM', nextRun: 'In 23 hours', status: 'active' },
    { id: '4', name: 'Cleanup - old-models', schedule: 'Weekly on Sun', nextRun: 'In 4 days', status: 'active' },
    { id: '5', name: 'Report - weekly-metrics', schedule: 'Weekly on Fri', nextRun: 'In 2 days', status: 'inactive' },
  ];

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <PageHeader
              title="Schedule Booking"
              subtitle="Schedule and manage automated jobs and training runs"
            />

            <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-24)' }}>
              <div className="card">
                <h3 className="text-heading-sm mb-16">Schedule Stats</h3>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Active Jobs</p>
                  <h3 className="text-body">4</h3>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Next Run</p>
                  <h3 className="text-body">In 23 hours</h3>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Failed This Week</p>
                  <h3 className="text-body">0</h3>
                </div>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Create Schedule</h3>
                <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-12)' }}>
                  <input
                    type="text"
                    placeholder="Job name"
                    className="input"
                  />
                  <select className="select">
                    <option>Select job type</option>
                    <option>Training</option>
                    <option>Evaluation</option>
                    <option>Data Processing</option>
                    <option>Deployment</option>
                  </select>
                  <select className="select">
                    <option>Schedule type</option>
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Cron</option>
                    <option>Manual</option>
                  </select>
                  <button type="submit" className="btn btn--primary">
                    Create Schedule
                  </button>
                </form>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Quick Actions</h3>
                <div className="flex flex-col" style={{ gap: 'var(--spacing-8)' }}>
                  <button className="btn btn--ghost w-100">
                    Run Now
                  </button>
                  <button className="btn btn--ghost w-100">
                    View Logs
                  </button>
                  <button className="btn btn--ghost w-100">
                    Edit Schedule
                  </button>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-heading-sm mb-16">Scheduled Jobs</h3>
              <div className="table">
                <thead>
                  <tr>
                    <th>Job Name</th>
                    <th>Schedule</th>
                    <th>Next Run</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => (
                    <tr key={job.id}>
                      <td>{job.name}</td>
                      <td>{job.schedule}</td>
                      <td>{job.nextRun}</td>
                      <td>
                        <span className={`pill pill--${job.status === 'active' ? 'blue' : ''}`} style={{ fontSize: 'var(--text-caption)' }}>
                          {job.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn--text">
                          Manage
                        </button>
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