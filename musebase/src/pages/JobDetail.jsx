import { useParams, Link } from 'react-router-dom';
import { PageHeader, StatusBadge } from '../components/Layout';

export default function JobDetailPage() {
  const { id } = useParams();

  const job = {
    id: id || '1',
    name: 'training-run-3',
    model: 'text-summarizer',
    status: 'completed',
    duration: '2h 15m',
    startTime: '2026-07-10 02:00',
    endTime: '2026-07-10 04:15',
    owner: 'Jane Doe',
    description: 'Training run for text summarization model with updated dataset',
    hyperparameters: {
      learningRate: '0.001',
      batchSize: '32',
      epochs: '50',
      optimizer: 'Adam'
    },
    metrics: {
      accuracy: '92.5%',
      loss: '0.28',
      f1Score: '0.91'
    }
  };

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <PageHeader
              title={job.name}
              subtitle={job.description}
            />

            <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-24)' }}>
              <div className="card">
                <h3 className="text-heading-sm mb-16">Job Details</h3>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Model</p>
                  <p className="text-body" style={{ fontWeight: 'var(--font-weight-semibold)' }}>{job.model}</p>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Status</p>
                  <StatusBadge status={job.status} />
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Duration</p>
                  <p className="text-body">{job.duration}</p>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Start Time</p>
                  <p className="text-body">{job.startTime}</p>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>End Time</p>
                  <p className="text-body">{job.endTime}</p>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Owner</p>
                  <p className="text-body">{job.owner}</p>
                </div>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Hyperparameters</h3>
                <div className="table">
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Learning Rate</td>
                      <td>{job.hyperparameters.learningRate}</td>
                    </tr>
                    <tr>
                      <td>Batch Size</td>
                      <td>{job.hyperparameters.batchSize}</td>
                    </tr>
                    <tr>
                      <td>Epochs</td>
                      <td>{job.hyperparameters.epochs}</td>
                    </tr>
                    <tr>
                      <td>Optimizer</td>
                      <td>{job.hyperparameters.optimizer}</td>
                    </tr>
                  </tbody>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-heading-sm mb-16">Metrics</h3>
              <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-24)' }}>
                <div className="text-center">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Accuracy</p>
                  <h3 className="text-body" style={{ fontWeight: 'var(--font-weight-semibold)' }}>{job.metrics.accuracy}</h3>
                </div>
                <div className="text-center">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Loss</p>
                  <h3 className="text-body" style={{ fontWeight: 'var(--font-weight-semibold)' }}>{job.metrics.loss}</h3>
                </div>
                <div className="text-center">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>F1 Score</p>
                  <h3 className="text-body" style={{ fontWeight: 'var(--font-weight-semibold)' }}>{job.metrics.f1Score}</h3>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-heading-sm mb-16">Actions</h3>
              <div className="flex" style={{ gap: 'var(--spacing-16)', flexWrap: 'wrap' }}>
                <Link to={`/jobs/${job.id}/logs`} className="btn btn--primary">
                  View Logs
                </Link>
                <Link to={`/jobs/${job.id}/artifacts`} className="btn btn--ghost">
                  Download Artifacts
                </Link>
                <button className="btn btn--ghost">
                  Rerun Job
                </button>
                <Link to={`/models/${job.model}`} className="btn btn--ghost">
                  View Model
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}