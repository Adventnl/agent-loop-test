import { PageHeader } from '../components/Layout';

export default function MetricsPage() {
  const metricCategories = [
    {
      category: 'Inference',
      metrics: [
        { name: 'Request Count', value: '13,039', unit: 'total requests' },
        { name: 'Avg Latency', value: '42', unit: 'ms' },
        { name: 'P99 Latency', value: '128', unit: 'ms' },
        { name: 'Error Rate', value: '0.12', unit: '%' },
      ]
    },
    {
      category: 'Resource Usage',
      metrics: [
        { name: 'CPU Avg', value: '23', unit: '%' },
        { name: 'Memory Avg', value: '45', unit: '%' },
        { name: 'GPU Util', value: '67', unit: '%' },
        { name: 'Disk I/O', value: '1.2', unit: 'GB/s' },
      ]
    },
    {
      category: 'Model Performance',
      metrics: [
        { name: 'Accuracy', value: '95.2', unit: '%' },
        { name: 'Precision', value: '94.8', unit: '%' },
        { name: 'Recall', value: '95.6', unit: '%' },
        { name: 'F1 Score', value: '95.2', unit: '%' },
      ]
    },
  ];

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <PageHeader
              title="Metrics Explorer"
              subtitle="Detailed metrics for your model performance and infrastructure"
            />

            {metricCategories.map((category, idx) => (
              <div key={idx} className="card">
                <h3 className="text-heading-sm mb-16">{category.category}</h3>
                <div className="grid grid-cols-4" style={{ gap: 'var(--spacing-24)' }}>
                  {category.metrics.map((metric, mIdx) => (
                    <div key={mIdx} className="text-center">
                      <p className="text-caption" style={{ color: 'var(--color-stone)' }}>{metric.name}</p>
                      <h3 className="text-body" style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                        {metric.value}
                        {metric.unit && <span style={{ fontSize: 'var(--text-caption)', color: 'var(--color-stone)' }}>{metric.unit}</span>}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="card">
              <h3 className="text-heading-sm mb-16">Export Metrics</h3>
              <div className="flex" style={{ gap: 'var(--spacing-16)', flexWrap: 'wrap' }}>
                <button className="btn btn--primary">
                  Export to CSV
                </button>
                <button className="btn btn--ghost">
                  Export to JSON
                </button>
                <button className="btn btn--ghost">
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}