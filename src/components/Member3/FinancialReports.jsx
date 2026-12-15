
import React from 'react';
import './FinancialReports.css';

const reportData = [
  {
    id: 'RPT001',
    title: 'Monthly Loan Performance',
    category: 'Loan Performance',
    date: '15 Dec 2026',
    status: 'Generated'
  },
  {
    id: 'RPT002',
    title: 'Credit Risk Summary',
    category: 'Risk Analysis',
    date: '12 Dec 2026',
    status: 'Generated'
  },
  {
    id: 'RPT003',
    title: 'Fraud Alert Summary',
    category: 'Fraud Detection',
    date: '10 Dec 2026',
    status: 'Under Review'
  },
  {
    id: 'RPT004',
    title: 'Loan Approval Analysis',
    category: 'Loan Performance',
    date: '08 Dec 2026',
    status: 'Generated'
  }
];

const riskData = [
  { label: 'Low Risk', count: 45, percentage: 45 },
  { label: 'Medium Risk', count: 25, percentage: 25 },
  { label: 'High Risk', count: 20, percentage: 20 },
  { label: 'Critical Risk', count: 10, percentage: 10 }
];

function FinancialReports() {
  const handleDownload = (report) => {
    const content = [
      'Financial Risk and Loan Management System',
      `Report: ${report.title}`,
      `Report ID: ${report.id}`,
      `Category: ${report.category}`,
      `Date: ${report.date}`,
      `Status: ${report.status}`,
      '',
      'This is a sample frontend demonstration report.'
    ].join('\n');

    const blob = new Blob([content], {
      type: 'text/plain;charset=utf-8'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `${report.id}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-page">
      <div className="reports-heading">
        <div>
          <h2>Financial Reports and Insights</h2>
          <p>Monitor loan performance, credit risk, and financial activity.</p>
        </div>

        <span className="reports-demo-label">Demo Data</span>
      </div>

      <div className="reports-stats">
        <div className="report-stat-card">
          <span>Total Applications</span>
          <h3>120</h3>
          <p>Sample applications</p>
        </div>

        <div className="report-stat-card">
          <span>Approved Loans</span>
          <h3>78</h3>
          <p>65% of applications</p>
        </div>

        <div className="report-stat-card">
          <span>Rejected Loans</span>
          <h3>24</h3>
          <p>20% of applications</p>
        </div>

        <div className="report-stat-card">
          <span>Pending Applications</span>
          <h3>18</h3>
          <p>15% of applications</p>
        </div>
      </div>

      <div className="reports-overview">
        <section className="reports-panel">
          <h3>Loan Application Overview</h3>
          <p className="reports-panel-subtitle">
            Sample distribution of loan applications
          </p>

          <div className="loan-overview-bar">
            <div className="approved-bar" style={{ width: '65%' }} />
            <div className="rejected-bar" style={{ width: '20%' }} />
            <div className="pending-bar" style={{ width: '15%' }} />
          </div>

          <div className="reports-legend">
            <span><i className="legend-approved" /> Approved: 65%</span>
            <span><i className="legend-rejected" /> Rejected: 20%</span>
            <span><i className="legend-pending" /> Pending: 15%</span>
          </div>
        </section>

        <section className="reports-panel">
          <h3>Risk Category Distribution</h3>
          <p className="reports-panel-subtitle">
            Sample distribution by risk level
          </p>

          {riskData.map((risk) => (
            <div className="risk-report-row" key={risk.label}>
              <div className="risk-report-label">
                <span>{risk.label}</span>
                <strong>{risk.count}%</strong>
              </div>

              <div className="risk-report-track">
                <div
                  className={`risk-report-fill ${risk.label
                    .toLowerCase()
                    .replace(' ', '-')}`}
                  style={{ width: `${risk.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </section>
      </div>

      <section className="reports-panel recent-reports">
        <div className="recent-reports-heading">
          <div>
            <h3>Recent Financial Reports</h3>
            <p className="reports-panel-subtitle">
              View and download sample reports.
            </p>
          </div>
        </div>

        <div className="reports-table-container">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Report Name</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {reportData.map((report) => (
                <tr key={report.id}>
                  <td>{report.id}</td>
                  <td>{report.title}</td>
                  <td>{report.category}</td>
                  <td>{report.date}</td>
                  <td>
                    <span
                      className={`report-status ${
                        report.status === 'Generated'
                          ? 'generated'
                          : 'review'
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="report-download-btn"
                      onClick={() => handleDownload(report)}
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="reports-disclaimer">
        Note: All figures and reports are illustrative sample data for
        frontend demonstration. They are not connected to live loan records.
      </p>
    </div>
  );
}

export default FinancialReports;
