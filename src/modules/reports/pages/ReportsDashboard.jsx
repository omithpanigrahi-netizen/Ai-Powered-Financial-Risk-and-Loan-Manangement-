

import React from "react";
import { reportStats, reportData } from "../data/reportData";

function ReportsDashboard() {
  return (
    <div className="container-fluid p-4">

      {/* Dashboard Heading */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold">Reports Dashboard</h2>
          <p className="text-muted mb-0">
            Manage customer, credit, risk and fraud reports
          </p>
        </div>

        <button className="btn btn-primary">
          + Generate Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        {reportStats.map((stat) => (
          <div className="col-md-6 col-lg-3" key={stat.id}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <p className="text-muted mb-2">{stat.title}</p>
                <h3 className="fw-bold">{stat.value}</h3>
                <small className="text-secondary">
                  {stat.description}
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Report Types */}
      <div className="mb-4">
        <h5 className="fw-bold mb-3">Available Report Types</h5>

        <div className="row g-3">
          {[
            "Customer Assessment",
            "Credit Report",
            "Risk Assessment",
            "Fraud Detection"
          ].map((type) => (
            <div className="col-md-6 col-lg-3" key={type}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <h6 className="fw-bold">{type}</h6>
                  <small className="text-muted">
                    View financial and assessment information
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Reports Table */}
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h5 className="fw-bold mb-3">Recent Reports</h5>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Report ID</th>
                  <th>Report Name</th>
                  <th>Customer</th>
                  <th>Application ID</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {reportData.map((report) => (
                  <tr key={report.id}>
                    <td>RPT-00{report.id}</td>
                    <td>{report.name}</td>
                    <td>{report.customerName}</td>
                    <td>{report.applicationId}</td>
                    <td>{report.category}</td>
                    <td>{report.date}</td>
                    <td>
                      <span
                        className={`badge ${
                          report.status === "Completed"
                            ? "bg-success"
                            : "bg-warning text-dark"
                        }`}
                      >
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

      {/* AI and Automation Information */}
      <div className="card shadow-sm border-0 mt-4">
        <div className="card-body">
          <h5 className="fw-bold">AI Reports & Automation</h5>
          <p className="text-muted mb-0">
            AI-generated report summaries, financial recommendations,
            PDF generation, email delivery and scheduled reports
            will be integrated in the upcoming development tasks.
          </p>
        </div>
      </div>

    </div>
  );
}

export default ReportsDashboard;
