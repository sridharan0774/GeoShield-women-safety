// export default function ScannerCard({ text }) {
//   return (
//     <div className="scanner">
//       <div className="loader"></div>
//       <p>{text}</p>
//     </div>
//   );
// }

export default function ScannerCard() {
  return (
    <div className="card scanning">
      <div className="pulse"></div>
      <h2>Analyzing Surroundings</h2>
      <p>Scanning nearby crime activity...</p>
    </div>
  );
}