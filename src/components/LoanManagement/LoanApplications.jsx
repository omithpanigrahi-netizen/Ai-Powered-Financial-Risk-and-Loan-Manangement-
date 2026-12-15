
import React, { useMemo, useState } from "react";
import "./LoanApplications.css";

const initialApplications = [
  {
    id: "LN1001",
    applicant: "Rahul Sharma",
    loanType: "Personal Loan",
    amount: 250000,
    date: "2026-12-10",
    status: "Pending",
    creditScore: 745,
  },
  {
    id: "LN1002",
    applicant: "Priya Verma",
    loanType: "Home Loan",
    amount: 2500000,
    date: "2026-12-09",
    status: "Approved",
    creditScore: 790,
  },
  {
    id: "LN1003",
    applicant: "Amit Kumar",
    loanType: "Business Loan",
    amount: 800000,
    date: "2026-12-08",
    status: "Rejected",
    creditScore: 580,
  },
  {
    id: "LN1004",
    applicant: "Sneha Reddy",
    loanType: "Education Loan",
    amount: 500000,
    date: "2026-12-07",
    status: "Pending",
    creditScore: 710,
  },
  {
    id: "LN1005",
    applicant: "Arjun Mehta",
    loanType: "Car Loan",
    amount: 650000,
    date: "2026-12-06",
    status: "Approved",
    creditScore: 765,
  },
];

function LoanApplications() {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const counts = {
    total: applications.length,
    pending: applications.filter((item) => item.status === "Pending").length,
    approved: applications.filter((item) => item.status === "Approved").length,
    rejected: applications.filter((item) => item.status === "Rejected").length,
  };

  const filteredApplications = useMemo(() => {
    return applications.filter((item) => {
      const matchesSearch =
        item.applicant.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const updateStatus = (id, status) => {
    setApplications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
    setSelectedApplication(null);
  };

  return (
    <div className="loan-page">
      <div className="loan-page-header">
        <div>
          <h1>Loan Applications</h1>
          <p>Manage and review customer loan applications.</p>
        </div>
      </div>

      <div className="loan-summary">
        <div className="loan-summary-card">
          <span>Total Applications</span>
          <h2>{counts.total}</h2>
        </div>
        <div className="loan-summary-card">
          <span>Pending</span>
          <h2>{counts.pending}</h2>
        </div>
        <div className="loan-summary-card">
          <span>Approved</span>
          <h2>{counts.approved}</h2>
        </div>
        <div className="loan-summary-card">
          <span>Rejected</span>
          <h2>{counts.rejected}</h2>
        </div>
      </div>

      <section className="loan-table-section">
        <div className="loan-table-header">
          <h2>Applications List</h2>

          <div className="loan-filters">
            <input
              type="text"
              placeholder="Search name or application ID..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="loan-table-wrapper">
          <table className="loan-table">
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Applicant</th>
                <th>Loan Type</th>
                <th>Amount</th>
                <th>Credit Score</th>
                <th>Application Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.applicant}</td>
                  <td>{item.loanType}</td>
                  <td>{formatAmount(item.amount)}</td>
                  <td>{item.creditScore}</td>
                  <td>{item.date}</td>
                  <td>
                    <span className={`loan-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="loan-view-button"
                      onClick={() => setSelectedApplication(item)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td colSpan="8" className="loan-empty">
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedApplication && (
        <div className="loan-modal-overlay">
          <div className="loan-modal">
            <button
              className="loan-modal-close"
              onClick={() => setSelectedApplication(null)}
            >
              ×
            </button>

            <h2>Application Details</h2>

            <div className="loan-detail-list">
              <p><strong>Application ID:</strong> {selectedApplication.id}</p>
              <p><strong>Applicant:</strong> {selectedApplication.applicant}</p>
              <p><strong>Loan Type:</strong> {selectedApplication.loanType}</p>
              <p><strong>Loan Amount:</strong> {formatAmount(selectedApplication.amount)}</p>
              <p><strong>Credit Score:</strong> {selectedApplication.creditScore}</p>
              <p><strong>Application Date:</strong> {selectedApplication.date}</p>
              <p><strong>Status:</strong> {selectedApplication.status}</p>
            </div>

            {selectedApplication.status === "Pending" && (
              <div className="loan-modal-actions">
                <button
                  className="loan-approve-button"
                  onClick={() => updateStatus(selectedApplication.id, "Approved")}
                >
                  Approve
                </button>
                <button
                  className="loan-reject-button"
                  onClick={() => updateStatus(selectedApplication.id, "Rejected")}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default LoanApplications;
