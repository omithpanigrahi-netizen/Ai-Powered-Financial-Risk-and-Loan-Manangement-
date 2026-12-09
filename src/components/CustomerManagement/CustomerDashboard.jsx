import React from "react";
import "./CustomerManagement.css";

function CustomerDashboard() {
  return (
    <div className="dashboard">
      <h1>Customer Dashboard</h1>
      <p>Welcome to Customer Management</p>
      <div className="cards">
        <div className="card"><h2>Total Customers</h2><p>120</p></div>
        <div className="card"><h2>Active Loans</h2><p>45</p></div>
        <div className="card"><h2>Pending Requests</h2><p>12</p></div>
      </div>
      <button>Add Customer</button>
      <button>View Customers</button>
    </div>
  );
}

export default CustomerDashboard;