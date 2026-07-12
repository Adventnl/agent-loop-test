import { PageHeader } from '../components/Layout';

export default function AlertsPage() {
  const alerts = [
    {
      id: '1',
      severity: 'warning',
      title: 'High memory usage detected',
      message: 'Deployment image-classifier-v2 memory usage exceeded 80% threshold',
      time: '5 min ago',
      resolved: false
    },
    {
      id: '2',
      severity: 'info',
      title: 'Model training completed',
      message: 'text-summarizer training run #3 completed successfully',
      time: '1 hour ago',
      resolved: true
    },
    {
      id: '3',
      severity: 'info',
      title: 'New deployment created',
      message: 'sentiment-analyzer deployed to production',
      time: '3 hours ago',
      resolved: true
    },
    {
      id: '4',
      severity: 'critical',
      title: 'Deployment unhealthy',
      message: 'recommendation-engine deployment returned 500 errors',
      time: '5 hours ago',
      resolved: false
    },
    {
      id: '5',
      severity: 'warning',
      title: 'Rate limit approaching',
      message: 'API requests approaching rate limit for team account',
      time: '6 hours ago',
      resolved: false
    },
  ];

  const severityColors = {
    critical: '#dc3545',
    warning: '#ffc107',
    info: '#17a2b8'
  };

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <PageHeader
              title="Alerts"
              subtitle="View and manage system alerts and notifications"
            />

            <div className="card">
              <div className="flex" style={{ gap: 'var(--spacing-16)', flexWrap: 'wrap', marginBottom: 'var(--spacing-24)' }}>
                <button className="btn btn--primary">
                  Acknowledge All
                </button>
                <button className="btn btn--ghost">
                  Clear Resolved
                </button>
                <button className="btn btn--ghost">
                  Configure Alerts
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-12)' }}>
                {alerts.map((alert) => (
                  <div key={alert.id} className="card" style={{
                    borderLeft: `4px solid ${severityColors[alert.severity]}`,
                    backgroundColor: alert.resolved ? 'rgba(0, 0, 0, 0.02)' : 'var(--color-pure-white)'
                  }}>
                    <div className="flex" style={{
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 'var(--spacing-16)'
                    }}>
                      <div style={{ flex: 1 }}>
                        <div className="flex" style={{ gap: 'var(--spacing-8)', alignItems: 'center', marginBottom: 'var(--spacing-8)' }}>
                          <span className={`pill pill--${alert.severity}`} style={{ fontSize: 'var(--text-caption)' }}>
                            {alert.severity}
                          </span>
                          <h4 className="text-body-sm" style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                            {alert.title}
                          </h4>
                        </div>
                        <p className="text-body-sm" style={{ color: 'var(--color-graphite)', marginBottom: 'var(--spacing-8)' }}>
                          {alert.message}
                        </p>
                        <p className="text-caption" style={{ color: 'var(--color-stone)' }}>
                          {alert.time}
                        </p>
                      </div>
                      {!alert.resolved && (
                        <button className="btn btn--ghost" style={{ fontSize: 'var(--text-caption)', padding: '4px 8px' }}>
                          Acknowledge
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}