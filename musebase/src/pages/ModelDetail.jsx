import { Link, useParams } from 'react-router-dom';
import { PageHeader, StatusBadge } from '../components/Layout';

export default function ModelDetailPage() {
  const { id } = useParams();

  const model = {
    id: id || '1',
    name: 'image-classifier-v2',
    description: 'A convolutional neural network for image classification with 95% accuracy on ImageNet.',
    version: '2.3.1',
    status: 'deployed',
    owner: 'Jane Doe',
    created: '2026-06-01',
    lastTrained: '2026-07-10',
    framework: 'PyTorch',
    accuracy: '95.2%',
    parameters: '45M',
    deployedAt: '2026-07-11',
  };

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <PageHeader
                title={model.name}
                subtitle={model.description}
              />
              <div className="flex" style={{ gap: 'var(--spacing-16)', flexWrap: 'wrap' }}>
                <button className="btn btn--ghost">
                  Edit Metadata
                </button>
                <button className="btn btn--primary">
                  Deploy New Version
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-24)' }}>
              <div className="card">
                <h3 className="text-heading-sm mb-16">Model Details</h3>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Version</p>
                  <p className="text-body" style={{ fontWeight: 'var(--font-weight-semibold)' }}>{model.version}</p>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Status</p>
                  <StatusBadge status={model.status} />
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Framework</p>
                  <p className="text-body">{model.framework}</p>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Created</p>
                  <p className="text-body">{model.created}</p>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Last Trained</p>
                  <p className="text-body">{model.lastTrained}</p>
                </div>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Performance Metrics</h3>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Accuracy</p>
                  <p className="text-body" style={{ fontWeight: 'var(--font-weight-semibold)' }}>{model.accuracy}</p>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Parameters</p>
                  <p className="text-body">{model.parameters}</p>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Deployed At</p>
                  <p className="text-body">{model.deployedAt}</p>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Owner</p>
                  <p className="text-body">{model.owner}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-heading-sm mb-16">Actions</h3>
              <div className="flex" style={{ gap: 'var(--spacing-16)', flexWrap: 'wrap' }}>
                <Link to={`/models/${model.id}/versions`} className="btn btn--primary">
                  View Versions
                </Link>
                <Link to={`/models/${model.id}/deployments`} className="btn btn--ghost">
                  View Deployments
                </Link>
                <Link to={`/models/${model.id}/logs`} className="btn btn--ghost">
                  View Logs
                </Link>
                <button className="btn btn--ghost">
                  Clone
                </button>
                <button className="btn btn--ghost">
                  Export
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}