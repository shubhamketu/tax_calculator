import React from "react";
import { useNavigate } from "react-router-dom";

function TaxSummaryPage() {
  const navigate = useNavigate();
  // Replace with your real calculation data as needed
  const totalIncome = 1500000;
  const taxableIncome = 1425000;
  const exemption = 75000;
  const taxPayable = 97500;

  return (
    <div style={{
      background: "#111", // Black background
      minHeight: "100vh",
      padding: "40px 0",
      fontFamily: "Inter, Arial, sans-serif"
    }}>
      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        background: "#e3f1fc", // Light blue summary box
        borderRadius: 16,
        padding: 40,
        boxShadow: "0 2px 16px rgba(44, 62, 80, 0.05)"
      }}>
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#3498db",
            color: "#fff",
            fontWeight: 600,
            fontSize: 20,
            border: "none",
            borderRadius: 8,
            padding: "10px 26px",
            cursor: "pointer",
            marginBottom: 24,
            marginRight: 16
          }}
        >
          &#8592; Back
        </button>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ fontWeight: 700, fontSize: 32, margin: 0 }}>
            Summary - FY 2025-2026 (AY 2026-2027)
            <span style={{ fontSize: 20, color: "#a0aec0", marginLeft: 8 }}>ⓘ</span>
          </h2>
          <div>
            <a href="#" style={{ color: "#2471eb", textDecoration: "none", marginRight: 24, fontWeight: 500 }}>
              Calculate for FY 2024-2025
            </a>
            <a href="#" style={{ color: "#2471eb", textDecoration: "none", fontWeight: 500 }}>
              ⟳ Recalculate
            </a>
          </div>
        </div>
        {/* Regime Tabs */}
        <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 28 }}>
          <span style={{
            fontWeight: 500, fontSize: 20, borderBottom: "3px solid #2471eb", paddingBottom: 6
          }}>
            New regime
          </span>
          <span style={{
            background: "#d1fae5", color: "#1abc9c", borderRadius: 8, fontWeight: 600, fontSize: 16, padding: "2px 14px", marginLeft: -10
          }}>Recommended</span>
          <span style={{
            fontWeight: 500, fontSize: 20, color: "#a0aec0", marginLeft: 24
          }}>
            Old regime
          </span>
        </div>
        {/* Main Grid */}
        <div style={{ display: "flex", gap: 32 }}>
          {/* Chart */}
          <div style={{
            flex: 1, background: "#f4f8fd", borderRadius: 16, padding: 32, boxSizing: "border-box"
          }}>
            {/* Placeholder chart */}
            <svg width="100%" height="250" viewBox="0 0 420 250">
              <rect x="30" y="30" width="50" height="190" fill="#d6e7fa" />
              <rect x="110" y="50" width="50" height="170" fill="#7bb6fa" />
              <rect x="190" y="210" width="50" height="10" fill="#274690" />
              <rect x="270" y="60" width="50" height="160" fill="#a8dafb" />
              <rect x="350" y="200" width="50" height="20" fill="#3cd278" />
              {/* Y axis labels */}
              <text x="0" y="45" fontSize="16" fill="#a0aec0">₹15.0 L</text>
              <text x="0" y="90" fontSize="16" fill="#a0aec0">₹11.3 L</text>
              <text x="0" y="135" fontSize="16" fill="#a0aec0">₹7.5 L</text>
              <text x="0" y="180" fontSize="16" fill="#a0aec0">₹3.8 L</text>
            </svg>
            <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 20 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 16, height: 16, background: "#d6e7fa", display: "inline-block", borderRadius: 3 }}></span> Total income</span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 16, height: 16, background: "#7bb6fa", display: "inline-block", borderRadius: 3 }}></span> Taxable income</span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 16, height: 16, background: "#274690", display: "inline-block", borderRadius: 3 }}></span> Deduction</span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 16, height: 16, background: "#3cd278", display: "inline-block", borderRadius: 3 }}></span> Tax payable</span>
            </div>
          </div>
          {/* Summary Boxes */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Total Income and Exemption */}
            <div style={{
              background: "#f4f8fd", borderRadius: 16, padding: 24, marginBottom: 10
            }}>
              <div style={{ fontSize: 20, color: "#888", fontWeight: 500 }}>Total income</div>
              <div style={{ fontSize: 32, fontWeight: 700, marginBottom: 10 }}>₹{totalIncome.toLocaleString()}</div>
              <div style={{ fontSize: 20, color: "#888", fontWeight: 500, marginTop: 12 }}>Exemption and deduction</div>
              <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>₹{exemption.toLocaleString()}</div>
              <div style={{ borderTop: "1px solid #e4e4e4", margin: "10px 0" }}></div>
              <div style={{ fontSize: 16, display: "flex", justifyContent: "space-between" }}><span>Exempt Allowances</span> <span>₹0</span></div>
              <div style={{ fontSize: 16, display: "flex", justifyContent: "space-between" }}><span>Standard Deductions</span> <span>₹{exemption.toLocaleString()}</span></div>
              <div style={{ fontSize: 16, display: "flex", justifyContent: "space-between" }}><span>Chapter VI A Deductions</span> <span>₹0</span></div>
            </div>
            {/* Taxable Income Box */}
            <div style={{
              background: "#f4f8fd", borderRadius: 16, padding: 24, marginBottom: 10
            }}>
              <div style={{ fontSize: 20, color: "#888", fontWeight: 500 }}>Taxable income</div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>₹{taxableIncome.toLocaleString()}</div>
            </div>
            {/* Tax Payable Box */}
            <div style={{
              background: "#f4f8fd", borderRadius: 16, padding: 24
            }}>
              <div style={{ fontSize: 20, color: "#888", fontWeight: 500 }}>Tax payable</div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>₹{taxPayable.toLocaleString()}</div>
              <div style={{ borderTop: "1px solid #e4e4e4", margin: "10px 0" }}></div>
              <div style={{ fontSize: 16, display: "flex", justifyContent: "space-between" }}><span>Income tax</span> <span>₹93,750</span></div>
              <div style={{ fontSize: 16, display: "flex", justifyContent: "space-between" }}><span>Surcharge</span> <span>₹0</span></div>
              <div style={{ fontSize: 16, display: "flex", justifyContent: "space-between" }}><span>Health and education cess</span> <span>₹3,750</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaxSummaryPage;