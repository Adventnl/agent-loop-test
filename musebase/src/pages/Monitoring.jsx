import { PageHeader } from '../components/Layout';

export default function MonitoringPage() {
  const metrics = [
    { name: 'Request Latency', value: '42ms', change: '-5ms' },
    { name: 'Error Rate', value: '0.12%', change: '-0.08%' },
    { name: 'Throughput', value: '1,245 req/min', change: '+156' },
    { name: 'CPU Usage', value: '23%', change: '-5%' },
    { name: 'Memory Usage', value: '45%', change: '+2%' },
    { name: 'GPU Utilization', value: '67%', change: '+3%' },
  ];

  const alerts = [
    { id: '1', severity: 'warning', message: 'High memory usage on deployment image-classifier-v2', time: '5 min ago' },
    { id: '2', severity: 'info', message: 'Model text-summarizer completed training', time: '1 hour ago' },
    { id: '3', severity: 'info', message: 'New deployment created for sentiment-analyzer', time: '3 hours ago' },
  ];

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <PageHeader
              title="Monitoring Dashboard"
              subtitle="Real-time metrics and alerts for your model deployments"
            />

            <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-24)' }}>
              <div className="card">
                <h3 className="text-heading-sm mb-16">System Metrics</h3>
                <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-16)' }}>
                  {metrics.map((metric, idx) => (
                    <div key={idx} className="card" style={{ borderLeft: '3px solid var(--color-notion-blue)', marginBottom: 'var(--spacing-12)' }}>
                      <p className="text-caption" style={{ color: 'var(--color-stone)' }}>{metric.name}</p>
                      <h3 className="text-body" style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                        {metric.value} <span style={{ color: metric.change.startsWith('+') ? '#28a745' : '#dc3545' }}>({metric.change})</span>
                      </h3>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Recent Alerts</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-12)' }}>
                  {alerts.map((alert) => (
                    <div key={alert.id} className="card" style={{
                      borderLeft: alert.severity === 'warning' ? '4px solid #ffc107' : '4px solid #17a2b8',
                      marginBottom: 'var(--spacing-8)'
                    }}>
                      <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <p className="text-body-sm" style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                            {alert.message}
                          </p>
                          <p className="text-caption" style={{ color: 'var(--color-stone)' }}>
                            {alert.time}
                          </p>
                        </div>
                        <span className={`pill pill--${alert.severity}`} style={{ fontSize: 'var(--text-caption)' }}>
                          {alert.severity}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn btn--text mt-16">
                  View All Alerts →
                </button>
              </div>
            </div>

            <div className="card">
              <h3 className="text-heading-sm mb-16">Performance Charts</h3>
              <div style={{
                height: '200px',
                background: 'linear-gradient(90deg, var(--color-sky-tint) 0%, var(--color-pure-white) 100%)',
                borderRadius: 'var(--radius-buttons)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'var(--spacing-16)'
              }}>
                <p className="text-body" style={{ color: 'var(--color-stone)' }}>
                  [Chart: Request Latency over Time]
                </p>
              </div>
              <div style={{
                height: '200px',
                background: 'linear-gradient(90deg, var(--color-sky-tint) 0%, var(--color-pure-white) 100%)',
                borderRadius: 'var(--radius-buttons)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'var(--spacing-16)'
              }}>
                <p className="text-body" style={{ color: 'var(--color-stone)' }}>
                  [Chart: CPU/Memory Usage]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}