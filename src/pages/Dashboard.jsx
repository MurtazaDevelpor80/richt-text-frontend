import { useState } from 'react';

export default function Dashboard({ setCurrentPage }) {
  const [stats] = useState({
    totalProducts: 0,
    activePolicies: 0,
    pendingApprovals: 0,
    recentActivities: []
  });

  return (
    <div className="dashboard">
      {/* Hero Section */}
      <div className="dashboard-hero">
        <div className="hero-content">
          <h1>Welcome to AI Product Admin Panel</h1>
          <p>Manage your AI products, view analytics, and configure policies from this central dashboard.</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => setCurrentPage('create')}>Create New Product</button>
            <button className="btn btn-secondary">View Reports</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-icon">🚀</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>{stats.totalProducts}</h3>
            <p>Total Products</p>
          </div>
          <div className="stat-trend positive">+12%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>{stats.activePolicies}</h3>
            <p>Active Policies</p>
          </div>
          <div className="stat-trend neutral">0%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>{stats.pendingApprovals}</h3>
            <p>Pending Approvals</p>
          </div>
          <div className="stat-trend negative">-5%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>98%</h3>
            <p>Success Rate</p>
          </div>
          <div className="stat-trend positive">+2%</div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="dashboard-content">
        <div className="content-section">
          <div className="section-header">
            <h2>Recent Activities</h2>
            <button className="btn-link">View All</button>
          </div>
          <div className="activity-list">
            {stats.recentActivities.length > 0 ? (
              stats.recentActivities.map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-icon">{activity.icon}</div>
                  <div className="activity-content">
                    <p>{activity.description}</p>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3>No Recent Activities</h3>
                <p>Start by creating your first product or policy.</p>
              </div>
            )}
          </div>
        </div>

        <div className="content-section">
          <div className="section-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="quick-actions">
            <button className="action-card" onClick={() => setCurrentPage('create')}>
              <div className="action-icon">➕</div>
              <h4>Create Product</h4>
              <p>Add a new AI product to your catalog</p>
            </button>

            <button className="action-card">
              <div className="action-icon">📝</div>
              <h4>Edit Policies</h4>
              <p>Configure and update your policies</p>
            </button>

            <button className="action-card">
              <div className="action-icon">📊</div>
              <h4>View Analytics</h4>
              <p>Check performance metrics and insights</p>
            </button>

            <button className="action-card">
              <div className="action-icon">⚙️</div>
              <h4>Settings</h4>
              <p>Configure system preferences</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
