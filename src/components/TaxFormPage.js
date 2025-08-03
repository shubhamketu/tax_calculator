import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const investmentOptions = [
  { type: "stocks", label: "Stocks", description: "Invest in company shares for long-term capital gains." },
  { type: "lic", label: "LIC", description: "Life Insurance Corporation plans for tax-saving and insurance." },
  { type: "mutualfunds", label: "Mutual Funds", description: "Diversified funds managed by professionals, including ELSS." },
  { type: "bonds", label: "Bonds", description: "Fixed-income securities issued by governments or corporations." },
  { type: "fd", label: "Fixed Deposit (FD)", description: "Bank or post office deposit with fixed tenure and assured returns." },
  { type: "p2p", label: "P2P Lending", description: "Peer-to-peer lending platforms for higher returns at higher risk." },
  { type: "nps", label: "NPS", description: "National Pension System for retirement planning with tax benefits." },
  { type: "reit", label: "REIT", description: "Real Estate Investment Trusts for investing in commercial properties." },
  { type: "gold", label: "Gold", description: "Physical or digital gold investments for portfolio diversification." },
  { type: "crypto", label: "Crypto", description: "Invest in cryptocurrencies like Bitcoin and Ethereum (high risk)." },
  { type: "ppf", label: "PPF", description: "Public Provident Fund for long-term, tax-free savings." },
  { type: "ulip", label: "ULIP", description: "Unit Linked Insurance Plans for insurance and investment." },
  { type: "etf", label: "ETF", description: "Exchange Traded Funds tracking indices or sectors." }
];

function TaxFormPage() {
  const [form, setForm] = useState({ name: "", age: "", salary: "" });
  const [showTable, setShowTable] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCalculateTax = (e) => {
    e.preventDefault();
    navigate("/tax-summary", { state: { ...form } });
  };

  const handleFinanceAdvice = (e) => {
    e.preventDefault();
    setShowTable(true);
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: 50,
        minHeight: "100vh",
        background: "#111",
        color: "#fff",
        fontSize: "2rem",
        paddingBottom: "2rem"
      }}
    >
      <h2 style={{ fontSize: "2.5rem", color: "#3498db" }}>Enter Your Details</h2>
      <form style={{ marginBottom: 30 }}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          style={{
            fontSize: "2rem",
            padding: "1rem",
            borderRadius: "0.5rem",
            border: "1px solid #3498db",
            marginBottom: "1.2rem"
          }}
        /><br /><br />
        <input
          name="age"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
          style={{
            fontSize: "2rem",
            padding: "1rem",
            borderRadius: "0.5rem",
            border: "1px solid #3498db",
            marginBottom: "1.2rem"
          }}
        /><br /><br />
        <input
          name="salary"
          type="number"
          placeholder="Annual Salary"
          value={form.salary}
          onChange={handleChange}
          required
          style={{
            fontSize: "2rem",
            padding: "1rem",
            borderRadius: "0.5rem",
            border: "1px solid #3498db",
            marginBottom: "1.2rem"
          }}
        /><br /><br />
        <button
          type="button"
          onClick={handleCalculateTax}
          style={{
            background: "#3498db",
            color: "#fff",
            fontSize: "2rem",
            padding: "1rem 2.5rem",
            border: "none",
            borderRadius: "2rem",
            marginRight: "2rem",
            cursor: "pointer",
            fontWeight: 600,
            boxShadow: "0 2px 16px 0 rgba(52,152,219,0.15)",
            transition: "background 0.2s"
          }}
          onMouseOver={e => (e.currentTarget.style.background = "#217dbb")}
          onMouseOut={e => (e.currentTarget.style.background = "#3498db")}
        >
          Calculate Tax
        </button>
        <button
          type="button"
          onClick={handleFinanceAdvice}
          style={{
            background: "#3498db",
            color: "#fff",
            fontSize: "2rem",
            padding: "1rem 2.5rem",
            border: "none",
            borderRadius: "2rem",
            cursor: "pointer",
            fontWeight: 600,
            boxShadow: "0 2px 16px 0 rgba(52,152,219,0.15)",
            transition: "background 0.2s"
          }}
          onMouseOver={e => (e.currentTarget.style.background = "#217dbb")}
          onMouseOut={e => (e.currentTarget.style.background = "#3498db")}
        >
          Finance Advice
        </button>
      </form>

      {showTable && (
        <div>
          <h3 style={{ color: "#9ad0ec", fontSize: "2rem" }}>Recommended Investment & Savings Methods</h3>
          <table
            border="1"
            style={{
              margin: "0 auto",
              background: "#181d25",
              color: "#e3f1fc",
              borderRadius: "1rem",
              fontSize: "1.8rem",
              boxShadow: "0 2px 12px rgba(52,152,219,0.08)"
            }}
          >
            <thead>
              <tr>
                <th>Method</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {investmentOptions.map((opt) => (
                <tr
                  key={opt.type}
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(`/investment/${opt.type}`)}
                >
                  <td>{opt.label}</td>
                  <td>{opt.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TaxFormPage;