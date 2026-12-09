import React, { useEffect, useMemo, useState } from "react";

const INITIAL_RECORDS = [
  { id: "CR-101", applicant: "Ramesh Kumar", score: 780, status: "Approved" },
  { id: "CR-102", applicant: "Anitha Reddy", score: 645, status: "Review" },
  { id: "CR-103", applicant: "Suresh Babu", score: 570, status: "High Risk" },
];

const STATUS_OPTIONS = ["Approved", "Review", "High Risk"];

const CreditDashboard = () => {
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(() => new Date().toLocaleTimeString());

  const [applicantName, setApplicantName] = useState("");
  const [creditScore, setCreditScore] = useState("720");
  const [applicantStatus, setApplicantStatus] = useState("Approved");

  useEffect(() => {
    if (!autoUpdate) return undefined;

    const timer = setInterval(() => {
      setRecords((prev) => {
        if (prev.length === 0) return prev;
        const targetIndex = Math.floor(Math.random() * prev.length);
        return prev.map((item, idx) => {
          if (idx !== targetIndex) return item;
          const delta = Math.floor(Math.random() * 21) - 10;
          const nextScore = Math.max(300, Math.min(900, item.score + delta));
          const nextStatus =
            nextScore >= 720 ? "Approved" : nextScore >= 620 ? "Review" : "High Risk";
          return { ...item, score: nextScore, status: nextStatus };
        });
      });
      setLastUpdated(new Date().toLocaleTimeString());
    }, 5000);

    return () => clearInterval(timer);
  }, [autoUpdate]);

  const summary = useMemo(() => {
    const total = records.length;
    const approved = records.filter((r) => r.status === "Approved").length;
    const highRisk = records.filter((r) => r.status === "High Risk").length;
    const avgScore =
      total > 0
        ? Math.round(records.reduce((acc, item) => acc + Number(item.score || 0), 0) / total)
        : 0;

    return { total, approved, highRisk, avgScore };
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const matchesSearch =
        item.applicant.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.trim().toLowerCase());
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [records, searchTerm, statusFilter]);

  const handleAddRecord = (e) => {
    e.preventDefault();
    const trimmedName = applicantName.trim();
    const numericScore = Number(creditScore);

    if (!trimmedName || Number.isNaN(numericScore)) return;

    const clampedScore = Math.max(300, Math.min(900, numericScore));
    const nextId = `CR-${101 + records.length}`;
    const newItem = {
      id: nextId,
      applicant: trimmedName,
      score: clampedScore,
      status: applicantStatus,
    };

    setRecords((prev) => [newItem, ...prev]);
    setApplicantName("");
    setCreditScore("720");
    setLastUpdated(new Date().toLocaleTimeString());
  };

  const handleStatusChange = (id, newStatus) => {
    setRecords((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    setLastUpdated(new Date().toLocaleTimeString());
  };

  const getStatusStyle = (status) => {
    if (status === "Approved") {
      return { backgroundColor: "#dcfce7", color: "#166534", border: "1px solid #86efac" };
    }
    if (status === "Review") {
      return { backgroundColor: "#fef9c3", color: "#854d0e", border: "1px solid #fde047" };
    }
    return { backgroundColor: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5" };
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "24px",
        fontFamily: "Segoe UI, Arial, sans-serif",
        textAlign: "left",
        background: "linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #ecfeff 100%)",
      }}
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          padding: "24px",
          boxShadow: "0 10px 25px rgba(15, 23, 42, 0.08)",
        }}
      >
        {/* Header & Live Auto-Update Toggle */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            background: "linear-gradient(90deg, #4f46e5 0%, #0ea5e9 100%)",
            color: "#ffffff",
            padding: "20px 24px",
            borderRadius: "12px",
            marginBottom: "22px",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: "24px" }}>Credit Dashboard (Live UI)</h2>
            <p style={{ margin: "6px 0 0", opacity: 0.92, fontSize: "14px" }}>
              Real-time credit score monitoring, instant filtering, and automatic summary updates.
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "12px", opacity: 0.95 }}>Last Sync: {lastUpdated}</span>
            <button
              type="button"
              onClick={() => setAutoUpdate((prev) => !prev)}
              style={{
                padding: "8px 14px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                backgroundColor: autoUpdate ? "#22c55e" : "#e2e8f0",
                color: autoUpdate ? "#ffffff" : "#0f172a",
              }}
            >
              {autoUpdate ? "Auto-Update: ON" : "Auto-Update: OFF"}
            </button>
          </div>
        </div>

        {/* Auto-Calculated Summary Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              padding: "18px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)",
              border: "1px solid #a5b4fc",
              color: "#1e1b4b",
            }}
          >
            <h4 style={{ margin: 0, fontSize: "14px" }}>Avg. Credit Score</h4>
            <p style={{ fontSize: "28px", fontWeight: "700", margin: "10px 0 0" }}>
              {summary.avgScore}
            </p>
          </div>

          <div
            style={{
              padding: "18px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
              border: "1px solid #7dd3fc",
              color: "#0c4a6e",
            }}
          >
            <h4 style={{ margin: 0, fontSize: "14px" }}>Total Applications</h4>
            <p style={{ fontSize: "28px", fontWeight: "700", margin: "10px 0 0" }}>
              {summary.total}
            </p>
          </div>

          <div
            style={{
              padding: "18px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)",
              border: "1px solid #86efac",
              color: "#14532d",
            }}
          >
            <h4 style={{ margin: 0, fontSize: "14px" }}>Approved Loans</h4>
            <p style={{ fontSize: "28px", fontWeight: "700", margin: "10px 0 0" }}>
              {summary.approved}
            </p>
          </div>

          <div
            style={{
              padding: "18px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #ffe4e6 0%, #fecdd3 100%)",
              border: "1px solid #fda4af",
              color: "#881337",
            }}
          >
            <h4 style={{ margin: 0, fontSize: "14px" }}>High Risk Flags</h4>
            <p style={{ fontSize: "28px", fontWeight: "700", margin: "10px 0 0" }}>
              {summary.highRisk}
            </p>
          </div>
        </div>

        {/* Add New Applicant Form */}
        <form
          onSubmit={handleAddRecord}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            padding: "14px",
            borderRadius: "12px",
            backgroundColor: "#f8fafc",
            border: "1px solid #e2e8f0",
            marginBottom: "18px",
          }}
        >
          <input
            type="text"
            placeholder="Applicant Name"
            value={applicantName}
            onChange={(e) => setApplicantName(e.target.value)}
            style={{
              flex: "1 1 200px",
              padding: "9px 12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
            }}
          />
          <input
            type="number"
            min="300"
            max="900"
            placeholder="Score (300-900)"
            value={creditScore}
            onChange={(e) => setCreditScore(e.target.value)}
            style={{
              width: "140px",
              padding: "9px 12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
            }}
          />
          <select
            value={applicantStatus}
            onChange={(e) => setApplicantStatus(e.target.value)}
            style={{
              padding: "9px 12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              backgroundColor: "#ffffff",
            }}
          >
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
          <button
            type="submit"
            style={{
              padding: "9px 16px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#4f46e5",
              color: "#ffffff",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            + Add Record
          </button>
        </form>

        {/* Search & Status Filter Bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            marginBottom: "14px",
          }}
        >
          <h3 style={{ margin: 0, color: "#0f172a" }}>Recent Credit Checks</h3>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <input
              type="text"
              placeholder="Search by ID or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: "8px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                minWidth: "200px",
              }}
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                padding: "8px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                backgroundColor: "#ffffff",
              }}
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "linear-gradient(90deg, #1e293b 0%, #334155 100%)",
                  color: "#ffffff",
                  textAlign: "left",
                }}
              >
                <th style={{ padding: "12px 14px" }}>ID</th>
                <th style={{ padding: "12px 14px" }}>Applicant</th>
                <th style={{ padding: "12px 14px" }}>Credit Score</th>
                <th style={{ padding: "12px 14px" }}>Status</th>
                <th style={{ padding: "12px 14px" }}>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((item, idx) => (
                <tr
                  key={item.id}
                  style={{
                    backgroundColor: idx % 2 === 0 ? "#ffffff" : "#f8fafc",
                    borderBottom: "1px solid #e2e8f0",
                  }}
                >
                  <td style={{ padding: "12px 14px", fontWeight: "600", color: "#4f46e5" }}>
                    {item.id}
                  </td>
                  <td style={{ padding: "12px 14px", color: "#1e293b" }}>{item.applicant}</td>
                  <td style={{ padding: "12px 14px", fontWeight: "700", color: "#0f172a" }}>
                    {item.score}
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <span
                      style={{
                        ...getStatusStyle(item.status),
                        padding: "4px 10px",
                        borderRadius: "999px",
                        fontSize: "12px",
                        fontWeight: "600",
                        display: "inline-block",
                      }}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <select
                      value={item.status}
                      onChange={(e) => handleStatusChange(item.id, e.target.value)}
                      style={{
                        padding: "6px 10px",
                        borderRadius: "6px",
                        border: "1px solid #cbd5e1",
                        backgroundColor: "#ffffff",
                      }}
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: "18px", textAlign: "center", color: "#64748b" }}>
                    No matching credit records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CreditDashboard;