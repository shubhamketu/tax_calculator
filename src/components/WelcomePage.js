import React from "react";
import { useNavigate } from "react-router-dom";

function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: 50,
        minHeight: "100vh",
        background: "#111", // black background
        paddingBottom: "4rem",
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: "#e3f1fc",
          borderRadius: "2.5rem",
          padding: "2rem 4rem",
          boxShadow: "0 2px 16px 0 rgba(52,152,219,0.15)",
          marginBottom: "2rem",
          marginTop: 0,
        }}
      >
        <h1
          style={{
            color: "#3498db",
            fontWeight: 700,
            fontSize: "2.8rem",
            margin: 0,
          }}
        >
          Welcome to Tax Calculator
        </h1>
      </div>
      <br />
      <button
        onClick={() => navigate("/tax-form")}
        style={{
          background: "#3498db",
          color: "#fff",
          fontSize: "2.5rem",
          padding: "1.2rem 4rem",
          border: "none",
          borderRadius: "2.5rem",
          cursor: "pointer",
          marginBottom: "2rem",
          boxShadow: "0 2px 16px 0 rgba(52,152,219,0.15)",
          fontWeight: 600,
          transition: "background 0.2s",
        }}
        onMouseOver={e => (e.currentTarget.style.background = "#217dbb")}
        onMouseOut={e => (e.currentTarget.style.background = "#3498db")}
      >
        Welcome
      </button>
      <div
        style={{
          margin: "0 auto",
          marginTop: "2.5rem",
          maxWidth: 600,
          background: "#181d25",
          borderRadius: "1rem",
          padding: "2rem",
          color: "#e3f1fc",
          fontSize: "1.15rem",
          boxShadow: "0 2px 12px rgba(52,152,219,0.08)",
        }}
      >
        <p>
          Use our easy-to-use tax calculator to estimate your annual income tax based on your earnings, deductions, and applicable tax rates. Whether you're a salaried employee, freelancer, or small business owner, this tool helps you quickly understand how much tax you may owe or how much refund you could expect.
        </p>
        <ul style={{ textAlign: "left", margin: "1.2rem auto", maxWidth: 500, color: "#aee2ff", fontWeight: 500 }}>
          <li>✅ Supports the latest tax rules and rates</li>
          <li>✅ Customize inputs like income, deductions, and filing status</li>
          <li>✅ Instant results with a clear tax breakdown</li>
          <li>✅ 100% free and secure — we don’t store any personal information</li>
        </ul>
      </div>
    </div>
  );
}

export default WelcomePage;