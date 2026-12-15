
import React, { useState } from "react";
import "./CreditAssessment.css";

const customerData = [
  {
    id: "CUST001",
    name: "Rahul Sharma",
    creditScore: 745,
    monthlyIncome: 65000,
    monthlyDebt: 15000,
    loanAmount: 250000,
    repaymentHistory: [
      { month: "November 2026", status: "Paid" },
      { month: "October 2026", status: "Paid" },
      { month: "September 2026", status: "Paid" },
      { month: "August 2026", status: "Late" },
      { month: "July 2026", status: "Paid" },
    ],
  },
  {
    id: "CUST002",
    name: "Priya Verma",
    creditScore: 790,
    monthlyIncome: 95000,
    monthlyDebt: 12000,
    loanAmount: 2500000,
    repaymentHistory: [
      { month: "November 2026", status: "Paid" },
      { month: "October 2026", status: "Paid" },
      { month: "September 2026", status: "Paid" },
      { month: "August 2026", status: "Paid" },
      { month: "July 2026", status: "Paid" },
    ],
  },
  {
    id: "CUST003",
    name: "Amit Kumar",
    creditScore: 580,
    monthlyIncome: 35000,
    monthlyDebt: 22000,
    loanAmount: 800000,
    repaymentHistory: [
      { month: "November 2026", status: "Late" },
      { month: "October 2026", status: "Late" },
      { month: "September 2026", status: "Missed" },
      { month: "August 2026", status: "Paid" },
      { month: "July 2026", status: "Late" },
    ],
  },
];

function CreditAssessment() {
  const [selectedId, setSelectedId] = useState("CUST001");

  const customer = customerData.find(
    (item) => item.id === selectedId
  );

  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const debtRatio =
    (customer.monthlyDebt / customer.monthlyIncome) * 100;

  const getCreditCategory = (score) => {
    if (score >= 750) return "Excellent";
    if (score >= 700) return "Good";
    if (score >= 650) return "Fair";
    return "Needs Review";
  };

  const getRiskLevel = (score, ratio) => {
    if (score >= 750 && ratio < 30) return "Low";
    if (score >= 650 && ratio < 45) return "Medium";
    return "High";
  };

  const creditCategory = getCreditCategory(customer.creditScore);
  const riskLevel = getRiskLevel(customer.creditScore, debtRatio);

  return (
    <div className="credit-page">

      <div className="credit-heading">
        <div>
          <h1>Credit Assessment</h1>
          <p>Review customer credit profiles and financial information.</p>
        </div>
      </div>

      <section className="credit-selector">
        <label htmlFor="customerSelect">Select Customer</label>

        <select
          id="customerSelect"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
        >
          {customerData.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} ({item.id})
            </option>
          ))}
        </select>
      </section>

      <section className="credit-profile">
        <div>
          <h2>{customer.name}</h2>
          <p>Customer ID: {customer.id}</p>
        </div>

        <div className="credit-score">
          <span>Credit Score</span>
          <strong>{customer.creditScore}</strong>
          <small>{creditCategory}</small>
        </div>
      </section>

      <section className="credit-cards">

        <div className="credit-card">
          <span>Monthly Income</span>
          <h2>{formatAmount(customer.monthlyIncome)}</h2>
        </div>

        <div className="credit-card">
          <span>Existing Monthly Debt</span>
          <h2>{formatAmount(customer.monthlyDebt)}</h2>
        </div>

        <div className="credit-card">
          <span>Debt-to-Income Ratio</span>
          <h2>{debtRatio.toFixed(1)}%</h2>
        </div>

        <div className="credit-card">
          <span>Requested Loan</span>
          <h2>{formatAmount(customer.loanAmount)}</h2>
        </div>

      </section>

      <section className="credit-analysis">

        <div className="credit-analysis-card">
          <h3>Credit Risk Analysis</h3>

          <div className="credit-analysis-row">
            <span>Credit Score Category</span>
            <strong>{creditCategory}</strong>
          </div>

          <div className="credit-analysis-row">
            <span>Debt-to-Income Ratio</span>
            <strong>{debtRatio.toFixed(1)}%</strong>
          </div>

          <div className="credit-analysis-row">
            <span>Risk Classification</span>
            <strong className={`risk-${riskLevel.toLowerCase()}`}>
              {riskLevel} Risk
            </strong>
          </div>

          <p className="credit-disclaimer">
            Illustrative assessment based on sample data and simplified
            thresholds. This is not an actual lending decision.
          </p>
        </div>

        <div className="credit-analysis-card">
          <h3>Repayment History</h3>

          <div className="repayment-table-wrapper">
            <table className="repayment-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Payment Status</th>
                </tr>
              </thead>

              <tbody>
                {customer.repaymentHistory.map((payment) => (
                  <tr key={payment.month}>
                    <td>{payment.month}</td>
                    <td>
                      <span
                        className={`repayment-status ${payment.status.toLowerCase()}`}
                      >
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </section>

    </div>
  );
}

export default CreditAssessment;
