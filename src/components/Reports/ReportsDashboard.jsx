
import React from 'react';
import './ReportsDashboard.css';

function ReportsDashboard() {
  const reportTypes = [
    {
      title: 'Customer Assessment',
      description: 'Loan eligibility and AI-generated customer summary.',
      icon: '👤'
    },
    {
      title: 'Credit Report',
      description: 'Credit history, active loans and repayment summary.',
      icon: '📊'
    },
    {
      title: 'Risk Assessment',
      description: 'Risk level, risk score and recommendations.',
      icon: '⚠️'
    },
    {
      title: 'Fraud Detection',
      description: 'Fraud score, suspicious activities and document mismatches.',
      icon: '🔍'
    }
  ];

  const recentReports = [
    {
      id: 1,
      name: 'Customer Assessment Report',
      customer: 'Customer 001',
      date: '09 Dec 2026',
      status: 'Completed'
    },
    {
      id: 2,
      name: 'Credit Report',
      customer: 'Customer 002',
      date: '08 Dec 2026',
      status: 'Pending'
    },
    {
      id: 3,
      name: 'Risk Assessment Report',
      customer: 'Customer 003',
      date: '07 Dec 2026',
      status: 'Completed'
    },
    {
      id: 4,
      name: 'Fraud Detection Report',
      customer: 'Customer 004',
      date: '06 Dec 2026',
      status: 'Completed'
    }
  ];

  return (
    <div className="reports-dashboard container-fluid p-4">

      <div className="mb-4">
        <h2>Reports Dashboard</h2>
        <p className="text-muted">
          Manage and monitor financial reports
        </p>
      </div>

      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="summary-card">
            <h6>Total Reports</h6>
            <h3>128</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="summary-card">
            <h6>Completed Reports</h6>
            <h3>96</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="summary-card">
            <h6>Pending Reports</h6>
            <h3>12</h3>
          </div>
        </div>

      </div>

      <h4 className="mb-3">Report Categories</h4>

      <div className="row g-3 mb-4">
        {reportTypes.map((report, index) => (
          <div className="col-md-6 col-lg-3" key={index}>
            <div className="report-card">
              <div className="report-icon">{report.icon}</div>
              <h5>{report.title}</h5>
              <p>{report.description}</p>
              <button className="btn btn-outline-primary btn-sm">
                View Report
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="recent-reports">
        <h4 className="mb-3">Recent Reports</h4>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentReports.map((report) => (
                <tr key={report.id}>
                  <td>{report.name}</td>
                  <td>{report.customer}</td>
                  <td>{report.date}</td>
                  <td>
                    <span className={
                      report.status === 'Completed'
                        ? 'status-completed'
                        : 'status-pending'
                    }>
                      {report.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default ReportsDashboard;
