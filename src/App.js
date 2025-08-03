import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomePage from "./components/WelcomePage";
import TaxFormPage from "./components/TaxFormPage";
import InvestmentDetailsPage from "./components/InvestmentDetailsPage";
import TaxSummaryPage from "./components/TaxSummaryPage"; // <-- Add this line

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/tax-form" element={<TaxFormPage />} />
        <Route path="/investment/:type" element={<InvestmentDetailsPage />} />
        <Route path="/tax-summary" element={<TaxSummaryPage />} />
      </Routes>
    </Router>
  );
}

export default App;