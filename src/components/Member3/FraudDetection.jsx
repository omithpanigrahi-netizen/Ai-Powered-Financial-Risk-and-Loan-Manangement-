
import React, { useState } from 'react';
import './FraudDetection.css';

const fraudApplications = [
  {
    id: 'LN2001',
    customer: 'Rahul Sharma',
    loanType: 'Personal Loan',
    amount: 250000,
    risk: 'High',
    reason: 'Multiple loan applications submitted within a short period',
    status: 'Under Investigation'
  },
  {
    id: 'LN2002',
    customer: 'Priya Verma',
    loanType: 'Home Loan',
    amount: 2500000,
    risk: 'Low',
    reason: 'No suspicious activity detected',
    status: 'Cleared'
  },
  {
    id: 'LN2003',
    customer: 'Amit Kumar',
    loanType: 'Business Loan',
    amount: 800000,
    risk: 'Critical',
    reason: 'Unusual income documents and inconsistent financial details',
    status: 'Under Investigation'
  },
  {
    id: 'LN2004',
    customer: 'Sneha Reddy',
    loanType: 'Education Loan',
    amount: 500000,
    risk: 'Medium',
    reason: 'Mismatch between submitted identity details',
    status: 'Pending Review'
  },
  {
    id: 'LN2005',
    customer: 'Arjun Mehta',
    loanType: 'Car Loan',
    amount: 650000,
    risk: 'High',
    reason: 'Unusual transaction pattern detected',
    status: 'Pending Review'
  }
];

function FraudDetection() {
  const [applications, setApplications] = useState(fraudApplications);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [selectedApplication, setSelectedApplication] = useState(null);

  const formatAmount = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.customer.toLowerCase().includes(search.toLowerCase()) ||
      app.id.toLowerCase().includes(search.toLowerCase());

    const matchesRisk =
      riskFilter === 'All' || app.risk === riskFilter;

    return matchesSearch && matchesRisk;
  });

  const updateStatus = (id, newStatus) => {
    setApplications((previous) =>
      previous.map((app) =>
        app.id === id ? { ...app, status: newStatus } : app
      )
    );

    setSelectedApplication(null);
  };

  const counts = {
    total: applications.length,
    critical: applications.filter((a) => a.risk === 'Critical').length,
    high: applications.filter((a) => a.risk === 'High').length,
    investigating: applications.filter(
      (a) => a.status === 'Under Investigation'
    ).length
  };

  return (
    <div className="fraud-page">
      <div className="fraud-heading">
        <div>
          <h2>Fraud Detection</h2>
          <p>Monitor suspicious loan applications and investigate fraud alerts.</p>
        </div>
        <span className="demo-label">Demo Data</span>
      </div>

      <div className="fraud-stats">
        <div className="fraud-stat-card">
          <span>Total Applications</span>
          <h3>{counts.total}</h3>
        </div>

        <div className="fraud-stat-card">
          <span>Critical Alerts</span>
          <h3>{counts.critical}</h3>
        </div>

        <div className="fraud-stat-card">
          <span>High Risk Alerts</span>
          <h3>{counts.high}</h3>
        </div>

        <div className="fraud-stat-card">
          <span>Under Investigation</span>
          <h3>{counts.investigating}</h3>
        </div>
      </div>

      <div className="fraud-toolbar">
        <input
          type="text"
          placeholder="Search by customer name or application ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
        >
          <option value="All">All Risk Levels</option>
          <option value="Low">Low Risk</option>
          <option value="Medium">Medium Risk</option>
          <option value="High">High Risk</option>
          <option value="Critical">Critical Risk</option>
        </select>
      </div>

      <div className="fraud-table-container">
        <table className="fraud-table">
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Customer</th>
              <th>Loan Amount</th>
              <th>Risk Level</th>
              <th>Investigation Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredApplications.length > 0 ? (
              filteredApplications.map((app) => (
                <tr key={app.id}>
                  <td>{app.id}</td>
                  <td>{app.customer}</td>
                  <td>{formatAmount(app.amount)}</td>
                  <td>
                    <span className={`fraud-risk ${app.risk.toLowerCase()}`}>
                      {app.risk}
                    </span>
                  </td>
                  <td>{app.status}</td>
                  <td>
                    <button
                      className="fraud-view-btn"
                      onClick={() => setSelectedApplication(app)}
                    >
                      Investigate
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="fraud-empty">
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedApplication && (
        <div className="fraud-modal-overlay">
          <div className="fraud-modal">
            <button
              className="fraud-close-btn"
              onClick={() => setSelectedApplication(null)}
            >
              ×
            </button>

            <h2>Investigation Details</h2>

            <div className="fraud-detail">
              <strong>Application ID:</strong>
              <span>{selectedApplication.id}</span>
            </div>

            <div className="fraud-detail">
              <strong>Customer:</strong>
              <span>{selectedApplication.customer}</span>
            </div>

            <div className="fraud-detail">
              <strong>Loan Type:</strong>
              <span>{selectedApplication.loanType}</span>
            </div>

            <div className="fraud-detail">
              <strong>Loan Amount:</strong>
              <span>{formatAmount(selectedApplication.amount)}</span>
            </div>

            <div className="fraud-detail">
              <strong>Risk Level:</strong>
              <span className={`fraud-risk ${selectedApplication.risk.toLowerCase()}`}>
                {selectedApplication.risk}
              </span>
            </div>

            <div className="fraud-reason">
              <strong>Alert Reason</strong>
              <p>{selectedApplication.reason}</p>
            </div>

            <div className="fraud-detail">
              <strong>Current Status:</strong>
              <span>{selectedApplication.status}</span>
            </div>

            <div className="fraud-modal-actions">
              <button
                className="fraud-clear-btn"
                onClick={() => updateStatus(selectedApplication.id, 'Cleared')}
              >
                Mark as Cleared
              </button>

              <button
                className="fraud-investigate-btn"
                onClick={() =>
                  updateStatus(selectedApplication.id, 'Under Investigation')
                }
              >
                Continue Investigation
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="fraud-disclaimer">
        Note: All applications and fraud alerts shown here are sample data
        for frontend demonstration only. No real fraud detection is performed.
      </p>
    </div>
  );
}

export default FraudDetection;
