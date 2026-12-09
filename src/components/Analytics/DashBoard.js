
import React from 'react';
import './DashBoard.css';

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Finance Analytics</h2>

        <ul>
          <li className="active">Dashboard</li>
          <li>Customers</li>
          <li>Loans</li>
          <li>Risk Analysis</li>
          <li>Fraud Detection</li>
          <li>Reports</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>Analytics</h1>
            <p>Financial overview and analytics dashboard</p>
          </div>
        </header>

      </main>
    </div>
  );
}

export default Dashboard;