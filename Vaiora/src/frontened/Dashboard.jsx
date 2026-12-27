
import "./dashboard.css"

function Dashboard({ onLogout }) {
  return (
    <div className="dashboard">

      <nav className="navbar">
        <h1>VAIORA</h1>

        <button onClick={onLogout}>
          Logout
        </button>
      </nav>

      <main className="dashboard-content">

        <p className="welcome-label">
          YOUR PERSONAL SPACE
        </p>

        <h2>Welcome Back!</h2>

        <p className="dashboard-subtitle">
          Everything you need, all in one place.
        </p>

        <div className="dashboard-grid">

          <div className="dashboard-card">
            <div className="card-icon">👤</div>
            <h3>My Profile</h3>
            <p>Manage your personal information.</p>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">⚙️</div>
            <h3>Settings</h3>
            <p>Customize your experience.</p>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">🔔</div>
            <h3>Notifications</h3>
            <p>Stay updated with everything.</p>
          </div>

        </div>

        <div className="dashboard-footer">
          <p>Welcome to the world of VAIORA.</p>
        </div>

      </main>
    </div>
  )
}

export default Dashboard
