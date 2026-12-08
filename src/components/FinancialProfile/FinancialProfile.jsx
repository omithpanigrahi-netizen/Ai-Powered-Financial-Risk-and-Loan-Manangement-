import React from "react";
import "./FinancialProfile.css";
function FinancialProfile(){
    return(
        <div className="financial-profile">
            <h1>Financial Profile</h1>
            <p>Manage your financial information</p>
        <section>
            <h1>personal Information</h1>
            <div>
            <ul>
                <li>Full name</li>
                <li>Email</li>
            </ul>
            </div>
        </section>
        <section>
            <h1>Emolyment Information</h1>
            <ul>
                <li>Employment Type</li>
                <li>Company Name</li>
            </ul>
        </section>
        <section>
            <h1>Income Information</h1>
            <ul>
                <li>Monthly Income</li>
            </ul>
        </section>
        <section>
            <ul>
                <li>Bank Name</li>
            </ul>
        </section>
        </div>
    );
}
export default FinancialProfile;
