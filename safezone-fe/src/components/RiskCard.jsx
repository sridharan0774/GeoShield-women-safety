import React from "react";
import "./RiskCard.css";

export default function RiskCard({ risk, reasons }) {
  return (
    <div className="risk-card">
      <h1>{risk}</h1>

      {(risk === "HIGH RISK" || risk === "CAUTION") && (
        <>
          <p className="subtitle">Please remain alert in this area.</p>

          <h3>Why this area is risky</h3>

          <ul>
            {Array.isArray(reasons) && reasons.length > 0 ? (
              reasons.map((r, i) => (
                <li key={i}>
                  <strong>{r.type}</strong> — {r.count} cases
                </li>
              ))
            ) : (
              <li>No recent incidents reported nearby.</li>
            )}
          </ul>

          <div className="alert-box">
            🚨 Avoid isolated areas and stay alert.
          </div>
        </>
      )}

      {risk === "SAFE" && (
        <p className="subtitle">No major incidents detected nearby.</p>
      )}

      <a href="tel:100" className="call-btn">
        📞 Call Police (100)
      </a>
    </div>
  );
}