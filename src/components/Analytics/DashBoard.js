
// import React from 'react';
// import './DashBoard.css';

// function Dashboard() {
//   return (
//     <div className="dashboard">

//       {/* Sidebar */}
//       <aside className="sidebar">
//         <h2>Finance Analytics</h2>

//         <ul>
//           <li className="active">Dashboard</li>
//           <li>Customers</li>
//           <li>Loans</li>
//           <li>Risk Analysis</li>
//           <li>Fraud Detection</li>
//           <li>Reports</li>
//         </ul>
//       </aside>

//       {/* Main Content */}
//       <main className="main-content">

//         {/* Header */}
//         <header className="dashboard-header">
//           <div>
//             <h1>Analytics</h1>
//             <p>Financial overview and analytics dashboard</p>
//           </div>
//         </header>

//       </main>
//     </div>
//   );
// }

// export default Dashboard;


import React, { useState } from 'react';
import './DashBoard.css';

import RiskAnalysis from '../Member3/RiskAnalysis';
import FraudDetection from '../Member3/FraudDetection';
import AIFinancialAssistant from '../Member3/AIFinancialAssistant';
import FinancialReports from '../Member3/FinancialReports';

function Dashboard() {
  const [activePage, setActivePage] = useState('Dashboard');

  const menuItems = [
    'Dashboard',
    'Customers',
    'Loans',
    'Risk Analysis',
    'Fraud Detection',
    'AI Financial Assistant',
    'Reports'
  ];

  const pageDescriptions = {
    Dashboard: 'Financial overview and analytics dashboard',
    Customers: 'Manage customer information',
    Loans: 'Manage customer loan applications',
    'Risk Analysis': 'Monitor customer financial risks and risk categories',
    'Fraud Detection': 'Monitor suspicious applications and fraud alerts',
    'AI Financial Assistant': 'Get AI-powered financial insights and summaries',
    Reports: 'View financial reports and insights'
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Finance Analytics</h2>

        <ul>
          {menuItems.map((item) => (
            <li
              key={item}
              className={activePage === item ? 'active' : ''}
              onClick={() => setActivePage(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>
              {activePage === 'Dashboard'
                ? 'Analytics'
                : activePage === 'Reports'
                ? 'Financial Reports and Insights'
                : activePage}
            </h1>

            <p>{pageDescriptions[activePage]}</p>
          </div>
        </header>

       {activePage === 'Risk Analysis' ? (
  <RiskAnalysis />
) : activePage === 'Fraud Detection' ? (
  <FraudDetection />
) : activePage === 'AI Financial Assistant' ? (
  <AIFinancialAssistant />
) : activePage === 'Reports' ? (
  <FinancialReports />
) : (
  <div>
    <h2>{activePage}</h2>
    <p>Select a section from the sidebar to continue.</p>
  </div>
)}
      </main>
    </div>
  );
}

export default Dashboard;
