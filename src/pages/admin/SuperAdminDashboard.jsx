import React from 'react';
import { dashboardStats } from './services/adminMockData';

function SuperAdminDashboard() {
  return (
    <div className="container-fluid p-4">
      <h2 className="mb-4">Super Admin Dashboard</h2>

      <div className="row g-3 mb-4">
        {dashboardStats.map((item, index) => (
          <div className="col-12 col-sm-6 col-md-3" key={index}>
            <div className={`card text-white bg-${item.color} h-100 shadow-sm`}>
              <div className="card-body">
                <h6 className="card-title">{item.title}</h6>
                <h2 className="card-text fw-bold">{item.count}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card shadow-sm">
        <div className="card-header bg-white fw-bold">System Overview</div>
        <div className="card-body">
          <p className="text-muted mb-0">
            Welcome to the Financial Validation System Super Admin panel.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SuperAdminDashboard;