export interface Template {
  id: string;
  name: string;
  description: string;
  html: string;
  css: string;
}

export const templates: Template[] = [
  {
    id: "landing-page",
    name: "Modern Landing Page",
    description: "SaaS landing page with navbar, hero section, features grid, and footer.",
    html: `<header class="navbar">
  <div class="logo">
    <div class="logo-icon"></div>
    <span>AuraFlow</span>
  </div>
  <nav class="nav-links">
    <a href="#features">Features</a>
    <a href="#pricing">Pricing</a>
    <a href="#about">About</a>
  </nav>
  <div class="nav-actions">
    <button class="btn btn-secondary">Log In</button>
    <button class="btn btn-primary">Start Free Trial</button>
  </div>
</header>

<main>
  <section class="hero">
    <div class="hero-content">
      <span class="badge">Introducing AuraFlow 2.0</span>
      <h1>Build beautiful wireframes, faster than ever</h1>
      <p>Transform your live website code or custom designs into clean, shareable wireframes in seconds. Align your product team instantly.</p>
      <div class="hero-buttons">
        <button class="btn btn-primary btn-lg">Get Started Now</button>
        <button class="btn btn-outline btn-lg">Watch Demo</button>
      </div>
    </div>
    <div class="hero-image-container">
      <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80" alt="App dashboard preview" class="hero-image" />
    </div>
  </section>

  <section id="features" class="features-section">
    <div class="section-header">
      <h2>Why design teams choose AuraFlow</h2>
      <p>Streamlined layout design from code structure to visual diagrams.</p>
    </div>
    
    <div class="grid-3">
      <div class="card">
        <div class="card-icon">⚡</div>
        <h3>Real-time Parsing</h3>
        <p>Paste any HTML code or URL and convert it immediately into clean wireframes.</p>
      </div>
      <div class="card">
        <div class="card-icon">🎨</div>
        <h3>Multiple Styles</h3>
        <p>Choose between clean modern tech layouts, sketchy hand-drawn styles, or blueprint grids.</p>
      </div>
      <div class="card">
        <div class="card-icon">💾</div>
        <h3>Flexible Export</h3>
        <p>Download your wireframes as SVGs, clean HTML blueprints, or high-resolution PNGs.</p>
      </div>
    </div>
  </section>

  <section class="cta-section">
    <h2>Ready to transform your workflow?</h2>
    <p>Sign up today and get access to unlimited conversions and custom sketchy exports.</p>
    <div class="cta-form">
      <input type="email" placeholder="Enter your email address" class="input-field" />
      <button class="btn btn-primary">Join Waitlist</button>
    </div>
  </section>
</main>

<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="logo">
        <div class="logo-icon"></div>
        <span>AuraFlow</span>
      </div>
      <p>Decouple aesthetics, focus on architecture.</p>
    </div>
    <div class="footer-links">
      <h4>Product</h4>
      <a href="#">Features</a>
      <a href="#">Integrations</a>
      <a href="#">Pricing</a>
    </div>
    <div class="footer-links">
      <h4>Resources</h4>
      <a href="#">Documentation</a>
      <a href="#">API Reference</a>
      <a href="#">Guides</a>
    </div>
  </div>
  <div class="footer-bottom">
    <p>&copy; 2026 AuraFlow Inc. All rights reserved.</p>
  </div>
</footer>`,
    css: `/* Layout Styling */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 2rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  background: white;
}
.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.25rem;
  color: #111;
}
.logo-icon {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
}
.nav-links {
  display: flex;
  gap: 2rem;
}
.nav-links a {
  text-decoration: none;
  color: #4b5563;
  font-weight: 500;
  transition: color 0.2s;
}
.nav-links a:hover {
  color: #111827;
}
.nav-actions {
  display: flex;
  gap: 0.75rem;
}
.btn {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-primary {
  background: #4f46e5;
  color: white;
}
.btn-primary:hover {
  background: #4338ca;
}
.btn-secondary {
  background: #f3f4f6;
  color: #374151;
}
.btn-secondary:hover {
  background: #e5e7eb;
}
.btn-outline {
  border-color: #d1d5db;
  background: transparent;
  color: #374151;
}
.btn-outline:hover {
  background: #f9fafb;
}
.btn-lg {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
}

/* Hero Section */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 4rem;
  padding: 5rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}
.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
}
.badge {
  background: #e0e7ff;
  color: #4338ca;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 600;
}
.hero-content h1 {
  font-size: 3rem;
  line-height: 1.15;
  color: #111827;
  font-weight: 800;
  margin: 0;
}
.hero-content p {
  font-size: 1.125rem;
  line-height: 1.6;
  color: #4b5563;
  margin: 0;
}
.hero-buttons {
  display: flex;
  gap: 1rem;
}
.hero-image-container {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  background: #f3f4f6;
}
.hero-image {
  width: 100%;
  display: block;
  object-fit: cover;
  aspect-ratio: 16/10;
}

/* Features Grid */
.features-section {
  padding: 5rem 2rem;
  background: #f9fafb;
  border-top: 1px solid rgba(0,0,0,0.03);
  border-bottom: 1px solid rgba(0,0,0,0.03);
}
.section-header {
  text-align: center;
  max-width: 600px;
  margin: 0 auto 3rem auto;
}
.section-header h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.5rem;
}
.section-header p {
  color: #6b7280;
}
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}
.card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
  border: 1px solid rgba(0,0,0,0.05);
}
.card-icon {
  font-size: 2rem;
  margin-bottom: 1rem;
}
.card h3 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #111827;
  margin-top: 0;
  margin-bottom: 0.5rem;
}
.card p {
  color: #4b5563;
  line-height: 1.5;
  margin: 0;
}

/* CTA */
.cta-section {
  padding: 6rem 2rem;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}
.cta-section h2 {
  font-size: 2.25rem;
  font-weight: 800;
  margin-bottom: 1rem;
}
.cta-section p {
  color: #4b5563;
  font-size: 1.125rem;
  margin-bottom: 2rem;
}
.cta-form {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  max-width: 500px;
  margin: 0 auto;
}
.input-field {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 1rem;
}
.input-field:focus {
  outline: none;
  border-color: #4f46e5;
}

/* Footer */
footer {
  background: #111827;
  color: #9ca3af;
  padding: 4rem 2rem 2rem 2rem;
  border-top: 1px solid rgba(255,255,255,0.05);
}
.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 4rem;
  max-width: 1200px;
  margin: 0 auto 3rem auto;
}
.footer-brand .logo {
  color: white;
  margin-bottom: 1rem;
}
.footer-brand p {
  max-width: 300px;
  line-height: 1.5;
}
.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.footer-links h4 {
  color: white;
  margin-top: 0;
  margin-bottom: 0.5rem;
}
.footer-links a {
  color: #9ca3af;
  text-decoration: none;
}
.footer-links a:hover {
  color: white;
}
.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.05);
  padding-top: 2rem;
  text-align: center;
  font-size: 0.875rem;
}`
  },
  {
    id: "dashboard",
    name: "Analytics Dashboard",
    description: "Classic grid layout with a side navigation bar, analytics summary cards, and a data list table.",
    html: `<div class="dashboard-container">
  <aside class="sidebar-nav">
    <div class="sidebar-header">
      <div class="sidebar-logo">⚡</div>
      <h3>PulseAnalytics</h3>
    </div>
    <ul class="nav-menu">
      <li class="active"><span class="menu-icon">📊</span> Overview</li>
      <li><span class="menu-icon">👤</span> Customers</li>
      <li><span class="menu-icon">💳</span> Payments</li>
      <li><span class="menu-icon">⚙️</span> Settings</li>
    </ul>
    <div class="sidebar-footer">
      <div class="avatar">JD</div>
      <div class="user-info">
        <span class="username">John Doe</span>
        <span class="role">Administrator</span>
      </div>
    </div>
  </aside>

  <main class="dashboard-content">
    <header class="content-header">
      <div>
        <h1>Dashboard Overview</h1>
        <p class="subtitle">Welcome back, John! Here is what's happening today.</p>
      </div>
      <button class="btn btn-primary">+ Generate Report</button>
    </header>

    <section class="stat-cards">
      <div class="stat-card">
        <div class="stat-meta">
          <span class="stat-label">Total Revenue</span>
          <span class="trend positive">+12.5%</span>
        </div>
        <div class="stat-value">$45,231.89</div>
        <p class="stat-comparison">vs. last month</p>
      </div>
      <div class="stat-card">
        <div class="stat-meta">
          <span class="stat-label">Active Users</span>
          <span class="trend positive">+8.2%</span>
        </div>
        <div class="stat-value">12,482</div>
        <p class="stat-comparison">vs. last week</p>
      </div>
      <div class="stat-card">
        <div class="stat-meta">
          <span class="stat-label">Bounce Rate</span>
          <span class="trend negative">-3.1%</span>
        </div>
        <div class="stat-value">42.3%</div>
        <p class="stat-comparison">vs. yesterday</p>
      </div>
    </section>

    <section class="table-section">
      <div class="table-header">
        <h3>Recent Transactions</h3>
        <input type="text" placeholder="Search transactions..." class="table-search" />
      </div>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Status</th>
              <th>Date</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div class="client-cell">
                  <div class="client-avatar">AC</div>
                  <div>
                    <span class="client-name">Acme Corp</span>
                    <span class="client-email">billing@acme.com</span>
                  </div>
                </div>
              </td>
              <td><span class="status-badge status-paid">Paid</span></td>
              <td>Oct 24, 2026</td>
              <td class="amount">$1,200.00</td>
            </tr>
            <tr>
              <td>
                <div class="client-cell">
                  <div class="client-avatar">DL</div>
                  <div>
                    <span class="client-name">DevLabs</span>
                    <span class="client-email">support@devlabs.io</span>
                  </div>
                </div>
              </td>
              <td><span class="status-badge status-pending">Pending</span></td>
              <td>Oct 23, 2026</td>
              <td class="amount">$850.00</td>
            </tr>
            <tr>
              <td>
                <div class="client-cell">
                  <div class="client-avatar">NK</div>
                  <div>
                    <span class="client-name">Nova Keys</span>
                    <span class="client-email">keys@nova.net</span>
                  </div>
                </div>
              </td>
              <td><span class="status-badge status-failed">Failed</span></td>
              <td>Oct 20, 2026</td>
              <td class="amount">$340.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</div>`,
    css: `/* Dashboard styles */
.dashboard-container {
  display: flex;
  height: 100vh;
  min-height: 600px;
  background-color: #f8fafc;
}

/* Sidebar */
.sidebar-nav {
  width: 260px;
  background-color: #0f172a;
  color: #94a3b8;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  border-right: 1px solid #1e293b;
}
.sidebar-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
}
.sidebar-logo {
  font-size: 1.5rem;
  background: #3b82f6;
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sidebar-header h3 {
  color: white;
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
}
.nav-menu {
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.nav-menu li {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.2s;
  font-weight: 500;
}
.nav-menu li:hover {
  background-color: #1e293b;
  color: white;
}
.nav-menu li.active {
  background-color: #3b82f6;
  color: white;
}
.menu-icon {
  font-size: 1.1rem;
}
.sidebar-footer {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid #1e293b;
}
.avatar {
  width: 40px;
  height: 40px;
  background-color: #38bdf8;
  color: #0f172a;
  font-weight: 700;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.user-info {
  display: flex;
  flex-direction: column;
}
.username {
  color: white;
  font-size: 0.875rem;
  font-weight: 600;
}
.role {
  font-size: 0.75rem;
}

/* Content Area */
.dashboard-content {
  flex: 1;
  padding: 2.5rem;
  overflow-y: auto;
}
.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}
.content-header h1 {
  font-size: 1.75rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}
.subtitle {
  color: #64748b;
  margin: 0.25rem 0 0 0;
}

/* Stat Cards */
.stat-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
}
.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(0,0,0,0.02);
}
.stat-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}
.stat-label {
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 500;
}
.trend {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.125rem 0.375rem;
  border-radius: 4px;
}
.trend.positive {
  background-color: #dcfce7;
  color: #15803d;
}
.trend.negative {
  background-color: #fee2e2;
  color: #b91c1c;
}
.stat-value {
  font-size: 1.875rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.25rem;
}
.stat-comparison {
  font-size: 0.75rem;
  color: #94a3b8;
  margin: 0;
}

/* Table */
.table-section {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
}
.table-header {
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
}
.table-header h3 {
  margin: 0;
  font-size: 1.125rem;
  color: #0f172a;
}
.table-search {
  padding: 0.5rem 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.875rem;
  width: 250px;
}
.table-wrapper {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}
th {
  background: #f8fafc;
  padding: 0.75rem 1.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  color: #64748b;
  border-bottom: 1px solid #e2e8f0;
}
td {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  font-size: 0.875rem;
}
tr:last-child td {
  border-bottom: none;
}
.client-cell {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.client-avatar {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.75rem;
}
.client-name {
  display: block;
  font-weight: 600;
  color: #0f172a;
}
.client-email {
  display: block;
  font-size: 0.75rem;
  color: #64748b;
}
.status-badge {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
}
.status-paid {
  background: #dcfce7;
  color: #166534;
}
.status-pending {
  background: #fef9c3;
  color: #854d0e;
}
.status-failed {
  background: #fee2e2;
  color: #991b1b;
}
.amount {
  font-weight: 600;
  color: #0f172a;
  text-align: right;
}
th:last-child, td:last-child {
  text-align: right;
}`
  },
  {
    id: "e-commerce",
    name: "E-Commerce Product Grid",
    description: "Grid layout of online store catalog cards with filters, pricing, rating icons, and shopping carts.",
    html: `<header class="store-header">
  <div class="store-nav">
    <h2 class="store-logo">ShopSwift</h2>
    <div class="cart-btn">
      🛒 Cart <span class="cart-count">2</span>
    </div>
  </div>
  <div class="filter-bar">
    <select class="select-filter">
      <option>All Categories</option>
      <option>Electronics</option>
      <option>Apparel</option>
    </select>
    <select class="select-filter">
      <option>Sort by: Featured</option>
      <option>Price: Low to High</option>
    </select>
  </div>
</header>

<main class="store-main">
  <div class="product-grid">
    <div class="product-card">
      <div class="badge-tag">Best Seller</div>
      <div class="product-img-wrapper">
        <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80" alt="Wireless Headphones" class="product-img" />
      </div>
      <div class="product-info">
        <span class="category">Electronics</span>
        <h4 class="title">SoundPro Noise-Cancelling Headphones</h4>
        <div class="rating">⭐️⭐️⭐️⭐️⭐️ <span class="reviews">(120)</span></div>
        <div class="price-row">
          <span class="price">$199.99</span>
          <button class="btn btn-primary add-to-cart">Add to Cart</button>
        </div>
      </div>
    </div>
    
    <div class="product-card">
      <div class="product-img-wrapper">
        <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80" alt="Minimalist Watch" class="product-img" />
      </div>
      <div class="product-info">
        <span class="category">Accessories</span>
        <h4 class="title">Chronos Minimalist Quartz Watch</h4>
        <div class="rating">⭐️⭐️⭐️⭐️☆ <span class="reviews">(45)</span></div>
        <div class="price-row">
          <span class="price">$120.00</span>
          <button class="btn btn-primary add-to-cart">Add to Cart</button>
        </div>
      </div>
    </div>

    <div class="product-card">
      <div class="product-img-wrapper">
        <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80" alt="Red Sneakers" class="product-img" />
      </div>
      <div class="product-info">
        <span class="category">Shoes</span>
        <h4 class="title">Apex Running Shoes - Crimson Red</h4>
        <div class="rating">⭐️⭐️⭐️⭐️⭐️ <span class="reviews">(88)</span></div>
        <div class="price-row">
          <span class="price">$89.95</span>
          <button class="btn btn-primary add-to-cart">Add to Cart</button>
        </div>
      </div>
    </div>
  </div>
</main>`,
    css: `/* E-Commerce Styling */
.store-header {
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 1rem 2rem;
}
.store-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
.store-logo {
  font-weight: 800;
  color: #e11d48;
  margin: 0;
}
.cart-btn {
  background: #f43f5e;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-weight: 600;
  cursor: pointer;
}
.cart-count {
  background: white;
  color: #f43f5e;
  padding: 0.1rem 0.4rem;
  border-radius: 50%;
  font-size: 0.75rem;
  margin-left: 0.25rem;
}
.filter-bar {
  display: flex;
  gap: 1rem;
}
.select-filter {
  padding: 0.375rem 0.75rem;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
}

.store-main {
  padding: 2rem;
  background: #f8fafc;
  min-height: calc(100vh - 120px);
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}
.product-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  transition: transform 0.2s, box-shadow 0.2s;
}
.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);
}
.badge-tag {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: #fbbf24;
  color: #78350f;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  z-index: 10;
}
.product-img-wrapper {
  background: #f1f5f9;
  aspect-ratio: 4/3;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.product-info {
  padding: 1.25rem;
}
.category {
  font-size: 0.75rem;
  color: #64748b;
  text-transform: uppercase;
  font-weight: 600;
}
.title {
  margin: 0.25rem 0 0.5rem 0;
  font-size: 0.95rem;
  color: #1e293b;
  line-height: 1.4;
  height: 40px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.rating {
  font-size: 0.8rem;
  margin-bottom: 1rem;
}
.reviews {
  color: #64748b;
}
.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e293b;
}
.add-to-cart {
  background: #2563eb;
  color: white;
  border: none;
  font-size: 0.8rem;
  padding: 0.5rem 0.75rem;
}`
  },
  {
    id: "login-page",
    name: "Sign In Form",
    description: "Centred card layout containing email & password inputs, social sign-in buttons, and feedback states.",
    html: `<div class="auth-wrapper">
  <div class="auth-card">
    <div class="auth-header">
      <div class="auth-logo">✦</div>
      <h2>Welcome Back</h2>
      <p>Log in to your dashboard to monitor system alerts.</p>
    </div>
    
    <div class="auth-social">
      <button class="btn-social">
        <span class="social-icon">G</span> Sign in with Google
      </button>
    </div>
    
    <div class="divider">
      <span>or continue with email</span>
    </div>
    
    <form class="auth-form" onsubmit="event.preventDefault()">
      <div class="input-group">
        <label>Email Address</label>
        <input type="email" placeholder="you@example.com" class="auth-input" />
      </div>
      <div class="input-group">
        <div class="label-row">
          <label>Password</label>
          <a href="#" class="forgot-link">Forgot password?</a>
        </div>
        <input type="password" placeholder="••••••••" class="auth-input" />
      </div>
      <div class="checkbox-group">
        <input type="checkbox" id="remember-me" />
        <label for="remember-me">Remember this device for 30 days</label>
      </div>
      
      <button class="btn btn-primary auth-submit">Sign In to Dashboard</button>
    </form>
    
    <p class="signup-footer">
      New to the platform? <a href="#">Create an account</a>
    </p>
  </div>
</div>`,
    css: `/* Auth Form Styles */
.auth-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f8fafc;
  padding: 2rem;
}
.auth-card {
  width: 100%;
  max-width: 440px;
  background: white;
  padding: 2.5rem;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 10px 15px -3px rgba(0,0,0,0.02), 0 4px 6px -2px rgba(0,0,0,0.02);
}
.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}
.auth-logo {
  font-size: 2rem;
  color: #8b5cf6;
  margin-bottom: 0.5rem;
}
.auth-header h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}
.auth-header p {
  font-size: 0.875rem;
  color: #64748b;
  margin-top: 0.5rem;
  line-height: 1.5;
}

.auth-social {
  margin-bottom: 1.5rem;
}
.btn-social {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e2e8f0;
  background: white;
  border-radius: 8px;
  font-weight: 500;
  color: #334155;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background-color 0.2s;
}
.btn-social:hover {
  background-color: #f8fafc;
}
.social-icon {
  font-weight: 700;
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  color: #94a3b8;
  font-size: 0.75rem;
  margin-bottom: 1.5rem;
  text-transform: uppercase;
  font-weight: 600;
}
.divider::before, .divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #e2e8f0;
}
.divider span {
  padding: 0 0.75rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}
.input-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #334155;
}
.label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.forgot-link {
  font-size: 0.75rem;
  color: #8b5cf6;
  text-decoration: none;
  font-weight: 500;
}
.forgot-link:hover {
  text-decoration: underline;
}
.auth-input {
  padding: 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.875rem;
}
.auth-input:focus {
  outline: none;
  border-color: #8b5cf6;
}

.checkbox-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.checkbox-group input {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}
.checkbox-group label {
  font-size: 0.825rem;
  color: #64748b;
  cursor: pointer;
}

.auth-submit {
  width: 100%;
  padding: 0.75rem;
  background: #8b5cf6;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}
.auth-submit:hover {
  background: #7c3aed;
}

.signup-footer {
  text-align: center;
  margin-top: 1.5rem;
  font-size: 0.875rem;
  color: #64748b;
}
.signup-footer a {
  color: #8b5cf6;
  text-decoration: none;
  font-weight: 600;
}
.signup-footer a:hover {
  text-decoration: underline;
}`
  }
];
