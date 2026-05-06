import React, { useState, useEffect } from "react";

function AdminDashboard() {
  const [data, setData] = useState([]);
  const [password, setPassword] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setPassword("");
    setIsLoaded(false);
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:5000/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ password })
      });

      const result = await res.json();

      if (result.error) {
        alert("Invalid Admin Credentials");
        return;
      }

      setData(result);
      setIsLoaded(true);
      setPassword("");
    } catch (error) {
      console.error(error);
      alert("Server error!");
    }
  };

  const clearData = async () => {
    if (window.confirm("Delete all feedback?")) {
      await fetch("http://localhost:5000/clear", {
        method: "DELETE"
      });

      setData([]);
      setIsLoaded(false);
      setPassword("");
    }
  };

  return (
    <div style={container}>
      
      {/* LOGIN */}
      {!isLoaded ? (
        <div style={center}>
          <div style={loginCard}>
            <h2>🔐 Admin Login</h2>

            <form autoComplete="off" onSubmit={(e) => e.preventDefault()}>
              <input type="text" style={{ display: "none" }} />

              <input
                type="password"
                name="admin-password"
                autoComplete="new-password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={input}
              />
            </form>

            <button onClick={fetchData} style={primaryBtn}>
              Login
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* HEADER */}
          <div style={header}>
            <div>
              <h2>📊 Dashboard</h2>
              <p>{data.length} feedback entries</p>
            </div>

            <button onClick={clearData} style={dangerBtn}>
              Clear All
            </button>
          </div>

          {/* DATA */}
          {data.length === 0 ? (
            <div style={empty}>No feedback yet</div>
          ) : (
            <div style={grid}>
              {data.map((item, i) => (
                <div key={i} style={card}>
                  
                  <div style={topRow}>
                    <span style={course}>{item.course}</span>
                    <span style={rating(item.rating)}>
                      ⭐ {item.rating}
                    </span>
                  </div>

                  <h3>{item.subject}</h3>

                  <p><b>Teaching:</b> {item.teaching}</p>
                  <p><b>Facility:</b> {item.facility}</p>

                  <div style={comment}>
                    "{item.comment || "No comment"}"
                  </div>

                  <div style={footer}>
                    <div style={avatar}>
                      {(item.name || "A")[0].toUpperCase()}
                    </div>
                    <div>
                      <b>{item.name || "Anonymous"}</b>
                      <div style={{ fontSize: "12px" }}>
                        {item.roll || "-"}
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ✅ FIXED STYLES

const container = {
  width: "100%",
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "20px"
};

const center = {
  display: "flex",
  justifyContent: "center",
  marginTop: "100px"
};

const loginCard = {
  background: "#fff",
  padding: "30px",
  borderRadius: "16px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  textAlign: "center",
  width: "300px"
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "15px 0",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const primaryBtn = {
  width: "100%",
  padding: "10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const dangerBtn = {
  padding: "10px 20px",
  background: "#ef4444",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px"
};

// 🔥 GRID FIX (NO MORE VERTICAL STACK)
const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px",
  width: "100%"
};

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
};

const topRow = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "10px"
};

const course = {
  fontSize: "12px",
  color: "#2563eb",
  fontWeight: "600"
};

const rating = (r) => ({
  background: r >= 4 ? "#dcfce7" : "#fee2e2",
  padding: "4px 8px",
  borderRadius: "6px",
  fontSize: "12px"
});

const comment = {
  marginTop: "10px",
  fontStyle: "italic",
  color: "#555"
};

const footer = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "15px"
};

const avatar = {
  width: "32px",
  height: "32px",
  borderRadius: "50%",
  background: "#2563eb",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold"
};

const empty = {
  textAlign: "center",
  padding: "40px",
  color: "#888"
};

export default AdminDashboard;