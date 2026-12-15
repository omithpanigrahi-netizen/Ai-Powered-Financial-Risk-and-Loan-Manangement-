import React, { useState } from "react";
import "./Dashboard.css";

import DecisionHealth from "../DecisionHealth/DecisionHealth";
import LoanPerformance from "../LoanPerformance/LoanPerformance";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import Statistics from "../Statistics/Statistics";
import RecentActivity from "../RecentActivity/RecentActivity";
import Charts from "../Charts/Charts";

import LoanApplications from "../LoanManagement/LoanApplications";
import CreditAssessment from "../LoanManagement/CreditAssessment";

import RiskAnalysis from "../Member3/RiskAnalysis";
import FraudDetection from "../Member3/FraudDetection";
import AIFinancialAssistant from "../Member3/AIFinancialAssistant";
import FinancialReports from "../Member3/FinancialReports";

function Dashboard() {
  const [activePage, setActivePage] = useState("Dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "Loan Applications":
        return <LoanApplications />;
      case "Credit Assessment":
        return <CreditAssessment />;
      case "Risk Analysis":
        return <RiskAnalysis />;
      case "Fraud Detection":
        return <FraudDetection />;
      case "AI Financial Assistant":
        return <AIFinancialAssistant />;
      case "Financial Reports":
        return <FinancialReports />;
      default:
        return (
          <>
            <h1>Employee Dashboard</h1>
            <p>Welcome to the Financial Risk and Loan Management System</p>
            <Statistics />
            <Charts />
            <RecentActivity />
            <DecisionHealth />
            <LoanPerformance />
          </>
        );
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <div className="dashboard-main">
        <Header activePage={activePage} />

        <div className="dashboard-content">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
