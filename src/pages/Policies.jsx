import RichTextEditor from "../components/editor/RichTextEditor";

export default function Policies() {
  return (
    <div className="policies-page">
      {/* Hero Section */}
      <div className="page-hero">
        <div className="hero-content">
          <h1>Policy Management</h1>
          <p>Create, edit, and manage policies for your AI products with our advanced rich text editor.</p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">0</span>
              <span className="stat-label">Active Policies</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">95%</span>
              <span className="stat-label">Compliance Rate</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2h</span>
              <span className="stat-label">Avg. Edit Time</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-icon">📝</div>
        </div>
      </div>

      {/* Editor Section */}
      <div className="editor-section">
        <div className="editor-container">
          <div className="editor-header">
            <h2>Rich Text Editor</h2>
            <p>Use the toolbar below to format your policy content with headings, lists, links, and more.</p>
          </div>

          <div className="editor-actions">
            <button className="btn btn-secondary">
              <span className="action-icon">📄</span>
              New Policy
            </button>
            <button className="btn btn-secondary">
              <span className="action-icon">💾</span>
              Save Draft
            </button>
            <button className="btn btn-primary">
              <span className="action-icon">📤</span>
              Publish Policy
            </button>
            <button className="btn btn-secondary">
              <span className="action-icon">📋</span>
              Preview
            </button>
          </div>

          <RichTextEditor />
        </div>

        {/* Editor Sidebar */}
        <div className="editor-sidebar">
          <div className="sidebar-card">
            <h3>📋 Quick Actions</h3>
            <div className="preview-options">
              <button className="preview-btn">Desktop</button>
              <button className="preview-btn">Mobile</button>
              <button className="preview-btn">Print</button>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>📊 Policy Stats</h3>
            <div className="policy-stats">
              <div className="stat-row">
                <span>Words</span>
                <span className="stat-value">0</span>
              </div>
              <div className="stat-row">
                <span>Characters</span>
                <span className="stat-value">0</span>
              </div>
              <div className="stat-row">
                <span>Reading Time</span>
                <span className="stat-value">0 min</span>
              </div>
              <div className="stat-row">
                <span>Last Saved</span>
                <span className="stat-value">Never</span>
              </div>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>💡 Editor Tips</h3>
            <ul>
              <li>Use headings (H1-H6) to structure your content</li>
              <li>Add links to reference external resources</li>
              <li>Use bullet points for lists and requirements</li>
              <li>Include tables for complex data</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
