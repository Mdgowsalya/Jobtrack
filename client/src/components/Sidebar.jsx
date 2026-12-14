const navigation = [
  { icon: '▦', label: 'Overview', active: true },
  { icon: '▤', label: 'Applications' },
  { icon: '▣', label: 'Calendar' },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <a className="brand" href="/" aria-label="JobTrack home">
        <span className="brand-mark" aria-hidden="true">J</span>
        <span>jobtrack<span className="brand-period">.</span></span>
      </a>
      <p className="sidebar-label">WORKSPACE</p>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map(({ icon, label, active }) => (
          <a
            className={`nav-link${active ? ' nav-link-active' : ''}`}
            href={label === 'Overview' ? '#overview' : `#${label.toLowerCase()}`}
            aria-current={active ? 'page' : undefined}
            key={label}
          >
            <span className="nav-icon" aria-hidden="true">{icon}</span>
            {label}
          </a>
        ))}
      </nav>
      <div className="sidebar-tip">
        <span className="tip-icon" aria-hidden="true">✦</span>
        <p className="tip-title">Small steps, big things.</p>
        <p className="tip-copy">Your next opportunity is closer than you think.</p>
      </div>
      <div className="profile">
        <div className="avatar" aria-hidden="true">JD</div>
        <div className="profile-copy">
          <span className="profile-name">Job Seeker</span>
          <span className="profile-caption">Your workspace</span>
        </div>
        <span className="profile-menu" aria-hidden="true">···</span>
      </div>
    </aside>
  )
}

export default Sidebar
