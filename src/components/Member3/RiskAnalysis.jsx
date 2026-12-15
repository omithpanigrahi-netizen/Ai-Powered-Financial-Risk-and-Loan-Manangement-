
import React, { useState } from 'react';
import './RiskAnalysis.css';

const riskData = [
  {
    id: 'LN1001',
    name: 'Rahul Sharma',
    loanType: 'Personal Loan',
    amount: 250000,
    score: 32,
    category: 'Low',
    reason: 'Stable income and good repayment history',
  },
  {
    id: 'LN1002',
    name: 'Priya Verma',
    loanType: 'Home Loan',
    amount: 2500000,
    score: 18,
    category: 'Low',
    reason: 'Strong credit profile and low debt ratio',
  },
  {
    id: 'LN1003',
    name: 'Amit Kumar',
    loanType: 'Business Loan',
    amount: 800000,
    score: 86,
    category: 'Critical',
    reason: 'High debt ratio and missed repayments',
  },
  {
    id: 'LN1004',
    name: 'Sneha Reddy',
    loanType: 'Education Loan',
    amount: 500000,
    score: 58,
    category: 'Medium',
    reason: 'Moderate financial risk',
  },
  {
    id: 'LN1005',
    name: 'Arjun Mehta',
    loanType: 'Car Loan',
    amount: 650000,
    score: 72,
    category: 'High',
    reason: 'High existing financial obligations',
  },
];

function RiskAnalysis() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filteredData = riskData.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || item.category === filter;

    return matchesSearch && matchesFilter;
  });

  const countRisk = (category) =>
    riskData.filter((item) => item.category === category).length;

  const formatAmount = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="risk-page">
      <div className="risk-heading">
        <div>
          <h2>Risk Analysis</h2>
          <p>Monitor customer financial risk and loan risk categories.</p>
        </div>
      </div>

      <div className="risk-summary">
        <div className="risk-card total">
          <p>Total Applications</p>
          <h3>{riskData.length}</h3>
        </div>

        <div className="risk-card low">
          <p>Low Risk</p>
          <h3>{countRisk('Low')}</h3>
        </div>

        <div className="risk-card medium">
          <p>Medium Risk</p>
          <h3>{countRisk('Medium')}</h3>
        </div>

        <div className="risk-card high">
          <p>High Risk</p>
          <h3>{countRisk('High')}</h3>
        </div>

        <div className="risk-card critical">
          <p>Critical Risk</p>
          <h3>{countRisk('Critical')}</h3>
        </div>
      </div>

      <div className="risk-table-section">
        <div className="risk-table-header">
          <div>
            <h3>Customer Risk Overview</h3>
            <p>Review risk levels for loan applications.</p>
          </div>
        </div>

        <div className="risk-controls">
          <input
            type="text"
            placeholder="Search customer or application ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Risk Categories</option>
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
            <option value="Critical">Critical Risk</option>
          </select>
        </div>

        <div className="risk-table-wrapper">
          <table className="risk-table">
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Customer</th>
                <th>Loan Type</th>
                <th>Loan Amount</th>
                <th>Risk Score</th>
                <th>Risk Category</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.loanType}</td>
                    <td>{formatAmount(item.amount)}</td>
                    <td>{item.score}/100</td>
                    <td>
                      <span className={`risk-badge ${item.category.toLowerCase()}`}>
                        {item.category}
                      </span>
                    </td>
                    <td>
                      <button
                        className="risk-view-btn"
                        onClick={() => setSelected(item)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="risk-empty">
                    No matching applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="risk-modal-overlay" onClick={() => setSelected(null)}>
          <div
            className="risk-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="risk-close"
              onClick={() => setSelected(null)}
            >
              ×
            </button>

            <h3>Risk Assessment Details</h3>

            <div className="risk-detail">
              <p><strong>Application ID:</strong> {selected.id}</p>
              <p><strong>Customer:</strong> {selected.name}</p>
              <p><strong>Loan Type:</strong> {selected.loanType}</p>
              <p><strong>Loan Amount:</strong> {formatAmount(selected.amount)}</p>
              <p><strong>Risk Score:</strong> {selected.score}/100</p>
              <p><strong>Risk Category:</strong> {selected.category}</p>
              <p><strong>Assessment Reason:</strong> {selected.reason}</p>
            </div>

            <p className="risk-note">
              Demo risk assessment data for frontend testing only.
              Scores and categories are illustrative, not validated lending decisions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default RiskAnalysis;
