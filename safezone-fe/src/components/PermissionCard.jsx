// export default function PermissionCard({ onAllow }) {
//   return (
//     <div className="card">
//       <h2>🛡️ SafeZone</h2>
//       <p>
//         Enable location access to monitor your surroundings and alert you
//         when entering high-risk zones.
//       </p>
//       <button onClick={onAllow}>
//         Enable Location Protection
//       </button>
//     </div>
//   );
// }

import "./RiskCard.css";

export default function RiskCard({ risk }) {
  if (!risk || risk === "UNAVAILABLE") {
    return (
      <div className="risk-card neutral">
        <h2>Safety Status</h2>
        <p>Unable to determine risk</p>
      </div>
    );
  }

  const level = risk.toLowerCase().replace(" ", "-");

  return (
    <div className={`risk-card ${level}`}>
      <h1>{risk}</h1>
      {risk === "SAFE" && <p>This area is considered safe.</p>}
      {risk === "CAUTION" && <p>Please remain alert in this area.</p>}
      {risk === "HIGH RISK" && (
        <p>High incident activity detected nearby.</p>
      )}
    </div>
  );
}