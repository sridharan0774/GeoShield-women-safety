// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [stage, setStage] = useState("permission");
//   const [status, setStatus] = useState("");

//   const requestLocation = () => {
//     navigator.geolocation.getCurrentPosition(
//       (pos) => {
//         setStage("scanning");

//         fetch("http://127.0.0.1:5000/predict", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             lat: pos.coords.latitude,
//             lng: pos.coords.longitude
//           })
//         })
//           .then(res => res.json())
//           .then(data => {
//             setStatus(data.status);
//             setStage("result");
//           });
//       },
//       () => alert("Location permission denied")
//     );
//   };

//   return (
//     <div className="container">
//       {stage === "permission" && (
//         <div className="card">
//           <h2>🛡️ SafeZone</h2>
//           <p>Enable location to check if your area is safe.</p>
//           <button onClick={requestLocation}>Enable Location</button>
//         </div>
//       )}

//       {stage === "scanning" && (
//         <div className="scanner">
//           <div className="loader"></div>
//           <p>Scanning your area...</p>
//         </div>
//       )}

//       {stage === "result" && (
//         <div className={`result ${status.toLowerCase()}`}>
//           {status === "SAFE" && "🟢 SAFE AREA"}
//           {status === "DANGEROUS_LOW" && "🟡 BE CAUTIOUS"}
//           {status === "DANGEROUS_HIGH" && "🔴 HIGH RISK AREA"}
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";
// import PermissionCard from "./components/PermissionCard";
// import ScannerCard from "./components/ScannerCard";
// import RiskCard from "./components/RiskCard";
// import "./App.css";

// function App() {
//   const [location, setLocation] = useState(null);
//   const [result, setResult] = useState(null);
//   const [scanning, setScanning] = useState(false);

//   const getLocation = () => {
//     navigator.geolocation.getCurrentPosition(async (pos) => {
//       const lat = pos.coords.latitude;
//       const lng = pos.coords.longitude;

//       setLocation({ lat, lng });
//       setScanning(true);

//       const res = await fetch("http://127.0.0.1:5000/predict", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ latitude: lat, longitude: lng })
//       });

//       const data = await res.json();

//       setTimeout(() => {
//         setResult(data);
//         setScanning(false);
//       }, 2000);
//     });
//   };

//   return (
//     <div className="app">
//       {!location && <PermissionCard onAllow={getLocation} />}
//       {scanning && <ScannerCard />}
//       {result && <RiskCard result={result} />}
//     </div>
//   );
// }

// export default App;

// import { motion, AnimatePresence } from "framer-motion";
// import React, { useState } from "react";
// import Navbar from "./components/Navbar";
// import RiskCard from "./components/RiskCard";
// import "./App.css";

// function App() {
//   const [page, setPage] = useState("welcome");
//   const [risk, setRisk] = useState(null);
//   const [fallback, setFallback] = useState(false);
//   const [locationName, setLocationName] = useState(null);

//   const requestLocation = () => {
//     setPage("scanning");
//     setRisk("LOADING");

//     if (!navigator.geolocation) {
//       setRisk("UNAVAILABLE");
//       setPage("result");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const { latitude, longitude } = position.coords;

//         const timeout = setTimeout(() => {
//           setRisk("UNAVAILABLE");
//           setPage("result");
//         }, 5000);

//         fetch("http://127.0.0.1:5000/predict", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ latitude, longitude })
//         })
//           .then((res) => res.json())
//           .then((data) => {
//             clearTimeout(timeout);
//             setRisk(data.risk);
//             setFallback(data.fallback || false);
//             setLocationName(data.location || null);
//             setPage("result");
//           })
//           .catch(() => {
//             clearTimeout(timeout);
//             setRisk("UNAVAILABLE");
//             setPage("result");
//           });
//       },
//       () => {
//         setRisk("UNAVAILABLE");
//         setPage("result");
//       }
//     );
//   };

//   return (
//     <div className="app">
//       <Navbar />

//       <div className="content">
//         <AnimatePresence mode="wait"></AnimatePresence>

 
//       {page === "welcome" && (
//   <motion.div
//     key="welcome"
//     initial={{ opacity: 0, y: 30 }}
//     animate={{ opacity: 1, y: 0 }}
//     exit={{ opacity: 0, y: -30 }}
//     transition={{ duration: 0.4 }}
//     className="card"
//   >
//     <h1>Welcome to SafeZone</h1>
//     <p>
//       AI-powered safety assessment system designed to help
//       women make safer decisions based on location intelligence.
//     </p>
//     <button onClick={() => setPage("permission")}>
//       Start Safety Check
//     </button>
//   </motion.div>
// )}

//         {page === "permission" && (
//           <div className="card">
//             <h2>📍 Location Permission</h2>
//             <p>
//               SafeZone needs access to your location to analyze
//               safety levels around you.
//             </p>
//             <button onClick={requestLocation}>
//               Allow & Continue
//             </button>
//           </div>
//         )}

//         {page === "scanning" && (
//           <div className="card">
//             <div className="loader"></div>
//             <p>Analyzing safety in your area…</p>
//           </div>
//         )}

//         {page === "result" && (
//           <div className="dashboard">

//             <RiskCard
//               risk={risk}
//               fallback={fallback}
//               location={locationName}
//             />

//             <div className="side-panel">

//               {(risk === "CAUTION" || risk === "HIGH RISK") && (
//                 <div className="alert-card">
//                   🚨 <strong>Safety Alert</strong>
//                   <p>
//                     High incident activity detected nearby.
//                     Please stay alert.
//                   </p>
//                 </div>
//               )}

//               <div className="police-card">
//                 <h3>👮 Emergency Contact</h3>
//                 <p>Local Police Station</p>
//                 <a href="tel:100" className="call-btn">
//                   📞 Call 100
//                 </a>
//               </div>

//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";
import "./App.css";
import RiskCard from "./components/RiskCard";

function App() {
  const [page, setPage] = useState("home");
  const [risk, setRisk] = useState(null);
  const [reasons, setReasons] = useState([]);

  const startScan = () => {
    setPage("scanning");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setTimeout(() => {
          fetch("http://127.0.0.1:5000/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            })
          })
            .then(res => res.json())
            .then(data => {
              setRisk(data.risk);
              setReasons(data.reasons || []);
              setPage("result");
            });
        }, 3000);
      },
      () => {
        alert("Location permission denied");
        setPage("home");
      }
    );
  };

  return (
    <div className="app">
      <div className="navbar">
        <h1>SafeZone</h1>
        <p>Women Safety Intelligence</p>
      </div>

      {page === "home" && (
        <div className="page">
          <div className="card">
            <h2>Check Area Safety</h2>
            <button onClick={startScan}>Check Now</button>
          </div>
        </div>
      )}

      {page === "scanning" && (
        <div className="page">
          <div className="scan-card">
            <div className="radar">
              <div className="sweep"></div>
            </div>
            <h2>Scanning Area</h2>
            <p className="scan-text">Analyzing nearby incidents…</p>
          </div>
        </div>
      )}

      {page === "result" && (
        <div className="page">
          <RiskCard risk={risk} reasons={reasons} />
        </div>
      )}
    </div>
  );
}

export default App;