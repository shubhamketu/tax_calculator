import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const investmentDetails = {
    stocks: {
        title: "Stocks",
        info: `Stocks are shares of ownership in a company. Investing in stocks can yield high returns over the long term, but also involves higher risk. Popular for those aiming for capital appreciation. Gains held over a year qualify for long-term capital gains tax benefits.`,
      },
      lic: {
        title: "LIC (Life Insurance Corporation)",
        info: `LIC offers a variety of life insurance policies that provide both protection and tax-saving benefits. Premiums paid are eligible for deduction under Section 80C of the Indian Income Tax Act. LIC is often considered a safe long-term investment.`,
      },
      mutualfunds: {
        title: "Mutual Funds",
        info: `Mutual Funds pool money from multiple investors to invest in stocks, bonds, or other assets. Equity Linked Savings Schemes (ELSS) are mutual funds that offer tax benefits under Section 80C and have a lock-in period of 3 years.`,
      },
      bonds: {
        title: "Bonds",
        info: `Bonds are fixed-income instruments that pay periodic interest and return the principal on maturity. They are considered lower risk compared to stocks and are suitable for income-focused investors.`,
      },
      fd: {
        title: "Fixed Deposit (FD)",
        info: `Fixed Deposits are low-risk investment options that offer fixed returns over a specified period. Interest earned is taxable, but FDs are popular for capital safety and assured returns.`,
      },
      p2p: {
        title: "P2P Lending",
        info: `Peer-to-peer lending platforms connect borrowers with individual lenders. Returns can be higher than traditional savings, but involve credit risk and are not backed by guarantees.`,
      },
      nps: {
        title: "National Pension System (NPS)",
        info: `NPS is a government-sponsored retirement savings scheme offering tax benefits under Sections 80C and 80CCD(1B). It invests in a mix of equity, corporate bonds, and government securities.`,
      },
      reit: {
        title: "REIT (Real Estate Investment Trust)",
        info: `REITs allow investors to earn income from real estate without owning property directly. They pay dividends from rental income and are traded on stock exchanges like equities.`,
      },
      gold: {
        title: "Gold",
        info: `Gold is a traditional hedge against inflation and currency fluctuations. You can invest via physical gold, gold ETFs, or Sovereign Gold Bonds (which offer interest and tax benefits).`,
      },
      crypto: {
        title: "Cryptocurrency",
        info: `Cryptocurrencies like Bitcoin and Ethereum are digital assets based on blockchain technology. They are highly volatile and speculative, suited only for investors with a high-risk appetite.`,
      },
      ppf: {
        title: "Public Provident Fund (PPF)",
        info: `PPF is a government-backed long-term savings scheme with tax-free interest. It has a 15-year lock-in period and qualifies for deductions under Section 80C.`,
      },
      ulip: {
        title: "Unit Linked Insurance Plan (ULIP)",
        info: `ULIPs combine insurance and investment in a single product. A part of the premium goes toward life cover, while the rest is invested in equity or debt funds. They also offer tax benefits.`,
      },
      etf: {
        title: "Exchange Traded Fund (ETF)",
        info: `ETFs are marketable securities that track an index, commodity, or a basket of assets. They offer diversification, low expense ratios, and are traded like stocks on exchanges.`,
      }
};

function InvestmentDetailsPage() {
  const { type } = useParams();
  const navigate = useNavigate();
  const detail = investmentDetails[type];

  if (!detail) {
    return (
      <div style={{ background: "#111", minHeight: "100vh", padding: "60px 0", color: "#fff" }}>
        <h2>Not Found</h2>
        <button
          onClick={() => navigate(-1)}
          style={{
            marginTop: 20,
            background: "#9ad0ec",
            color: "#111",
            fontWeight: 700,
            fontSize: "2rem",
            padding: "1.2rem 3.5rem",
            border: "none",
            borderRadius: "1rem",
            cursor: "pointer"
          }}
        >
          &#8592; Back
        </button>
      </div>
    );
  }

  return (
    <div style={{
      background: "#111",
      minHeight: "100vh",
      padding: "60px 0",
      color: "#fff"
    }}>
      <div style={{
        margin: "50px auto",
        maxWidth: 600,
        textAlign: "center"
      }}>
        <h2>{detail.title}</h2>
        <div
          style={{
            background: "#e3f1fc",
            color: "#111",
            borderRadius: "1rem",
            padding: "2.2rem 2rem",
            marginBottom: "2.5rem",
            fontSize: "1.35rem",
            fontWeight: 500,
            boxShadow: "0 2px 12px 0 rgba(52,152,219,0.10)"
          }}
        >
          {detail.info}
        </div>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#9ad0ec",
            color: "#111",
            fontWeight: 700,
            fontSize: "2rem",
            padding: "1.2rem 3.5rem",
            border: "none",
            borderRadius: "1rem",
            cursor: "pointer"
          }}
        >
          &#8592; Back
        </button>
      </div>
    </div>
  );
}

export default InvestmentDetailsPage;