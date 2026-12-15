import React from "react";
import "./Sidebar.css";

function Sidebar({ activePage, onNavigate }) {
  const menuItems = [
    "Dashboard",
    "Loan Applications",
    "Credit Assessment",
    "Risk Analysis",
    "Fraud Detection",
    "AI Financial Assistant",
    "Financial Reports"
  ];

  return (
    <div className="sidebar">
      <h2>Rainbow Bank</h2>

      <ul>
        {menuItems.map((item) => (
          <li
            key={item}
            className={activePage === item ? "active" : ""}
            onClick={() => onNavigate(item)}
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="logout">Logout</div>
    </div>
  );
}

export default Sidebar;
