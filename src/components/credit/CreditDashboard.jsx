import React, { useState } from "react";

const CreditDashboard = () => {
  const [creditSummary] = useState({
    averageCreditScore: 742,
    totalApplications: 128,
    approvedLoans: 86,
    highRiskCount: 14,
  });

  const [recentRecords] = useState([
    { id: "CR-101", applicant: "Ramesh Kumar", score: 780, status: "Approved" },
    { id: "CR-102", applicant: "Anitha Reddy", score: 645, status: "Review" },
    { id: "CR-103", applicant: "Suresh Babu", score: 570, status: "High Risk" },
  ]);

  return (
    <div style={{ padding: "24px", fontFamily: "Arial, sans-serif", textAlign: "left" }}>
      <h2>Credit Dashboard</h2>
      <p>Overview of customer credit scores, loan validation status, and risk flags.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
          marginTop: "20px",
          marginBottom: "28px",
        }}
      >
        <div style={{ padding: "16px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#fafafa" }}>
          <h4>Avg. Credit Score</h4>
          <p style={{ fontSize: "24px", fontWeight: "bold", margin: "8px 0 0" }}>
            {creditSummary.averageCreditScore}
          </p>
        </div>

        <div style={{ padding: "16px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#fafafa" }}>
          <h4>Total Applications</h4>
          <p style={{ fontSize: "24px", fontWeight: "bold", margin: "8px 0 0" }}>
            {creditSummary.totalApplications}
          </p>
        </div>

        <div style={{ padding: "16px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#fafafa" }}>
          <h4>Approved Loans</h4>
          <p style={{ fontSize: "24px", fontWeight: "bold", margin: "8px 0 0", color: "#2e7d32" }}>
            {creditSummary.approvedLoans}
          </p>
        </div>

        <div style={{ padding: "16px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#fafafa" }}>
          <h4>High Risk Flags</h4>
          <p style={{ fontSize: "24px", fontWeight: "bold", margin: "8px 0 0", color: "#c62828" }}>
            {creditSummary.highRiskCount}
          </p>
        </div>
      </div>

      <h3>Recent Credit Checks</h3>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "12px",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f4f4f4", textAlign: "left" }}>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Applicant</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Credit Score</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {recentRecords.map((item) => (
            <tr key={item.id}>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.id}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.applicant}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.score}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CreditDashboard;