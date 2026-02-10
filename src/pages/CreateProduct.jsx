import ProductForm from "../components/products/ProductForm";

export default function CreateProduct() {
  return (
    <div className="create-product-page">
      {/* Hero Section */}
      <div className="page-hero">
        <div className="hero-content">
          <h1>Create New AI Product</h1>
          <p>Define your AI product specifications, features, and requirements to get started with development.</p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">0</span>
              <span className="stat-label">Products Created</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">98%</span>
              <span className="stat-label">Success Rate</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24h</span>
              <span className="stat-label">Avg. Setup Time</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-icon">🚀</div>
        </div>
      </div>

      {/* Form Section */}
      <div className="form-section">
        <div className="form-container">
          <div className="form-header">
            <h2>Product Details</h2>
            <p>Fill in the information below to create your AI product.</p>
          </div>
          <ProductForm />
        </div>

        {/* Tips Sidebar */}
        <div className="tips-sidebar">
          <div className="tips-card">
            <h3>💡 Pro Tips</h3>
            <ul>
              <li>Choose a descriptive name that clearly indicates the product's purpose</li>
              <li>Provide detailed descriptions to help with AI training</li>
              <li>Include specific use cases and target audience</li>
              <li>Add relevant tags for better categorization</li>
            </ul>
          </div>

          <div className="tips-card">
            <h3>📋 Checklist</h3>
            <div className="checklist">
              <label className="checklist-item">
                <input type="checkbox" disabled />
                <span>Product name defined</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" disabled />
                <span>Description added</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" disabled />
                <span>Category selected</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" disabled />
                <span>Tags assigned</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
