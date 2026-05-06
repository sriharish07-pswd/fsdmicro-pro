import React, { useState } from "react";
import FeedbackForm from "./FeedbackForm";
import AdminDashboard from "./AdminDashboard";

function App() {
  const [page, setPage] = useState("home");
  const [adminKey, setAdminKey] = useState(0);

  const goToAdmin = () => {
    setAdminKey(prev => prev + 1);
    setPage("admin");
  };

  return (
    <div style={container}>
      
      {/* HOME */}
      {page === "home" && (
        <div style={homeWrapper}>
          <h1 style={titleStyle}>Feedback Portal</h1>

          <div style={buttonGroup}>
            <button style={primaryBtn} onClick={() => setPage("form")}>
              Give Feedback
            </button>

            <button style={secondaryBtn} onClick={goToAdmin}>
              Admin Login
            </button>
          </div>
        </div>
      )}

      {/* FORM */}
      {page === "form" && (
        <div style={pageWrapper}>
          <button style={backBtn} onClick={() => setPage("home")}>
            ← Back
          </button>
          <FeedbackForm />
        </div>
      )}

      {/* ADMIN */}
      {page === "admin" && (
        <div style={pageWrapper}>
          <button style={backBtn} onClick={() => setPage("home")}>
            ← Back
          </button>
          <AdminDashboard key={adminKey} />
        </div>
      )}
    </div>
  );
}
const container = {
  minHeight: "100vh",
  background: "#f1f5f9",
  position: "relative"
};

// ✅ ONLY home is centered
const homeWrapper = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center"
};

// ✅ normal layout for other pages
const pageWrapper = {
  paddingTop: "80px",
  display: "flex",
  justifyContent: "center"
};

const titleStyle = {
  fontSize: "2.8rem",
  marginBottom: "40px",
  color: "#1e293b"
};

const buttonGroup = {
  display: "flex",
  gap: "20px"
};

const primaryBtn = {
  padding: "15px 30px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer"
};

const secondaryBtn = {
  padding: "15px 30px",
  backgroundColor: "#0f172a",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer"
};

const backBtn = {
  position: "absolute",
  top: "20px",
  left: "20px",
  padding: "8px 14px",
  backgroundColor: "#e2e8f0",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

export default App;