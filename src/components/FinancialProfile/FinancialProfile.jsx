
import React from "react";
import "./FinancialProfile.css";

function FinancialProfile() {
  return (
    <div className="financial-profile">

      <h1>Financial Profile</h1>
      <p>Manage your financial information</p>

      <section>
        <h2>Personal Information</h2>

        <label>Full Name</label>
        <input type="text" placeholder="Enter your full name" />

        <label>Email</label>
        <input type="email" placeholder="Enter your email" />

        <label>Phone Number</label>
        <input type="tel" placeholder="Enter phone number" />

        <label>Date of Birth</label>
        <input type="date" />

        <label>Address</label>
        <input type="text" placeholder="Enter your address" />
      </section>

      <button>Save Information</button>

    </div>
  );
}

export default FinancialProfile;
