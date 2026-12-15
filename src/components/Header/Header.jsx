import React from "react";
import "./Header.css";

function Header({ activePage = "Dashboard" }) {
  const pageTitle =
    activePage === "Dashboard" ? "Employee Dashboard" : activePage;

  return (
    <div className="top-header">
      <div className="header-title">
        <h2>{pageTitle}</h2>
      </div>

      <div className="header-actions">
        <input
          type="text"
          placeholder="Search applications..."
          className="search-box"
        />

        <button
          className="notification-btn"
          aria-label="Notifications"
          type="button"
        >
          Notifications
        </button>

        <div className="employee-profile">
          <div className="profile-circle">E</div>
          <div>
            <h4>Employee</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
