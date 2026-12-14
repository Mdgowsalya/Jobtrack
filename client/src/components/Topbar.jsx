function Topbar() {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Workspace</span>
        <span className="breadcrumb-divider">/</span>
        <strong>Overview</strong>
      </div>
      <div className="topbar-actions">
        <span className="today-label">YOUR JOB SEARCH HQ</span>
        <button className="icon-button notification-button" type="button" aria-label="Notifications">
          <span aria-hidden="true">♧</span>
          <i />
        </button>
      </div>
    </header>
  )
}

export default Topbar
