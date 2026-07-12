import { Link } from 'react-router-dom';
import { PageHeader } from '../components/Layout';

export default function TeamPage() {
  const members = [
    { id: '1', name: 'Jane Doe', role: 'ML Engineer', email: 'jane@musebase.ai', status: 'online' },
    { id: '2', name: 'Mike Smith', role: 'Data Scientist', email: 'mike@musebase.ai', status: 'away' },
    { id: '3', name: 'Alex Lee', role: 'MLOps', email: 'alex@musebase.ai', status: 'online' },
    { id: '4', name: 'Sarah Chen', role: 'Researcher', email: 'sarah@musebase.ai', status: 'offline' },
    { id: '5', name: 'Tom Wilson', role: 'ML Engineer', email: 'tom@musebase.ai', status: 'online' },
  ];

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="flex flex-col" style={{ gap: 'var(--spacing-24)' }}>
            <PageHeader
              title="Team Management"
              subtitle="Manage team members, roles, and access permissions"
            />

            <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-24)' }}>
              <div className="card">
                <h3 className="text-heading-sm mb-16">Team Stats</h3>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Total Members</p>
                  <h3 className="text-body">{members.length}</h3>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Online Now</p>
                  <h3 className="text-body">3</h3>
                </div>
                <div className="mb-16">
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>Roles</p>
                  <p className="text-body">ML Engineer, Data Scientist, MLOps, Researcher</p>
                </div>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Invite Team Member</h3>
                <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-12)' }}>
                  <input
                    type="email"
                    placeholder="Email address"
                    className="input"
                  />
                  <select className="select">
                    <option>Role</option>
                    <option>ML Engineer</option>
                    <option>Data Scientist</option>
                    <option>MLOps</option>
                    <option>Researcher</option>
                  </select>
                  <button type="submit" className="btn btn--primary">
                    Send Invite
                  </button>
                </form>
              </div>

              <div className="card">
                <h3 className="text-heading-sm mb-16">Team Activity</h3>
                <div className="mb-16">
                  <p className="text-body-sm mb-4">Jane Doe deployed image-classifier-v2</p>
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>10 minutes ago</p>
                </div>
                <div className="mb-16">
                  <p className="text-body-sm mb-4">Mike Smith started training text-summarizer</p>
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>1 hour ago</p>
                </div>
                <div className="mb-16">
                  <p className="text-body-sm mb-4">Alex Lee updated deployment config</p>
                  <p className="text-caption" style={{ color: 'var(--color-stone)' }}>3 hours ago</p>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-heading-sm mb-16">Team Members</h3>
              <div className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member) => (
                    <tr key={member.id}>
                      <td>
                        <div className="flex" style={{ alignItems: 'center', gap: 'var(--spacing-8)' }}>
                          <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: 'var(--radius-pills)',
                            background: 'var(--color-marigold)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--color-ink-black)',
                            fontWeight: 'var(--font-weight-semibold)',
                            fontSize: 'var(--text-caption)'
                          }}>
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          {member.name}
                        </div>
                      </td>
                      <td>{member.role}</td>
                      <td>{member.email}</td>
                      <td>
                        <span className={`pill pill--${member.status === 'online' ? 'blue' : member.status === 'away' ? 'sky' : ''}`} style={{
                          fontSize: 'var(--text-caption)'
                        }}>
                          {member.status}
                        </span>
                      </td>
                      <td>
                        <Link to={`/team/${member.id}`} className="btn btn--text">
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