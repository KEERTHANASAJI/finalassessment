import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '💰',
      title: 'Track Expenses',
      description: 'Easily track all your daily expenses in one place'
    },
    {
      icon: '📊',
      title: 'View Analytics',
      description: 'Get insights into your spending habits'
    },
    {
      icon: '✏️',
      title: 'Manage Entries',
      description: 'Edit or delete expenses anytime'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Works on all your devices'
    }
  ];

  const stats = [
    { value: '1000+', label: 'Active Users' },
    { value: '50K+', label: 'Expenses Tracked' },
    { value: '4.8★', label: 'User Rating' },
    { value: '24/7', label: 'Support' }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Take Control of Your <span className="gradient-text">Finances</span>
          </h1>
          <p className="hero-subtitle">
            Track, manage, and analyze your expenses effortlessly with our 
            intuitive expense tracker. Stay on top of your budget and achieve 
            your financial goals.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary btn-large"
              onClick={() => navigate('/dashboard')}
            >
              Go to Dashboard
            </button>
            
          </div>
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
       
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">
          Why Choose <span className="gradient-text">ExpenseTracker</span>?
        </h2>
        <p className="section-subtitle">
          Everything you need to manage your expenses effectively
        </p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2 className="section-title">
          How It <span className="gradient-text">Works</span>
        </h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Add Expenses</h3>
              <p>Quickly add your expenses with title, amount, category, and date</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Track Everything</h3>
              <p>View all your expenses in an organized dashboard</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Manage & Update</h3>
              <p>Edit or delete expenses as needed</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Tracking?</h2>
          <p>Join thousands of users who are already managing their expenses better</p>
          <button 
            className="btn btn-primary btn-large"
            onClick={() => navigate('/dashboard')}
          >
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;