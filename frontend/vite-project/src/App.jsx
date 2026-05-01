import { useState, useEffect } from "react";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [remarksInput, setRemarksInput] = useState({});

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("startup");
  const [search, setSearch] = useState("");

  const [message, setMessage] = useState("");

  const [startupName, setStartupName] = useState("");
  const [founderName, setFounderName] = useState("");
  const [sector, setSector] = useState("");
  const [description, setDescription] = useState("");
  const [docLink, setDocLink] = useState("");

  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [allApplications, setAllApplications] = useState([]);
  // 🔥 Auto login on refresh
useEffect(() => {
  const token = localStorage.getItem("token");

  if (token) {
    setIsLoggedIn(true);

    // Optional: restore basic user (fallback)
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }
}, []);

  const handleAuth = async () => {
    const url = isLogin
      ? "https://ayush-startup-backend-8l4g.onrender.com/api/auth/login"
      : "https://ayush-startup-backend-8l4g.onrender.com/api/auth/signup";

    const body = isLogin
      ? { email, password }
      : { name, email, password, role };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(isLogin ? "Login successful" : "Signup successful");

        if (data.token) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user)); // 🔥 NEW

  setCurrentUser(data.user);
  setIsLoggedIn(true);
}
      } else {
        setMessage(data.message);
      }
    } catch {
      setMessage("Error connecting to server");
    }
  };

  const handleSubmitApplication = async () => {
     if (!startupName || !founderName || !sector || !description || !docLink) {
    setMessage("Please fill all fields");
    return;
  }
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("https://ayush-startup-backend-8l4g.onrender.com/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          startupName,
          founderName,
          ayushSector: sector,
          description,
          documentLink: docLink,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Application submitted successfully");
        setStartupName("");
        setFounderName("");
        setSector("");
        setDescription("");
        setDocLink("");
      } else {
        setMessage(data.message);
      }
    } catch {
      setMessage("Error submitting application");
    }
  };

  const fetchMyApplications = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("https://ayush-startup-backend-8l4g.onrender.com/api/applications/my", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (res.ok) {
        setApplications(data);
        setMessage("Applications loaded");
      } else {
        setMessage(data.message);
      }
    } catch {
      setMessage("Error fetching applications");
    }
  };

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("https://ayush-startup-backend-8l4g.onrender.com/api/applications/my", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (res.ok) {
        setStats({
          total: data.length,
          pending: data.filter((a) => a.status === "pending").length,
          approved: data.filter((a) => a.status === "approved").length,
          rejected: data.filter((a) => a.status === "rejected").length,
        });

        setMessage("Dashboard loaded");
      }
    } catch {
      setMessage("Error loading stats");
    }
  };

  const fetchAllApplications = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("https://ayush-startup-backend-8l4g.onrender.com/api/applications", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (res.ok) {
        setAllApplications(data);
        setMessage("All applications loaded");
      } else {
        setMessage(data.message);
      }
    } catch {
      setMessage("Error fetching all applications");
    }
  };

  const updateApplicationStatus = async (id, status) => {
    const remarks =
  remarksInput[id] ||
  (status === "approved"
    ? "Application approved"
    : "Application rejected");

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `https://ayush-startup-backend-8l4g.onrender.com/api/applications/${id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status, remarks }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setMessage(`Application ${status} successfully`);
        fetchAllApplications();
      } else {
        setMessage(data.message);
      }
    } catch {
      setMessage("Error updating status");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setCurrentUser(null);
    setApplications([]);
    setAllApplications([]);
    setStats(null);
    setMessage("Logged out successfully");
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
  };

  const buttonStyle = {
    padding: "12px 20px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#1f7a4d",
    color: "white",
    cursor: "pointer",
    fontSize: "15px",
    marginRight: "10px",
    marginBottom: "10px",
  };

  const secondaryButton = {
    ...buttonStyle,
    backgroundColor: "#555",
  };

  const rejectButton = {
    ...buttonStyle,
    backgroundColor: "#b3261e",
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f4f8f6", fontFamily: "Arial", padding: "30px" }}>
      <div style={{ maxWidth: "1100px", margin: "auto" }}>
        <div style={{ backgroundColor: "#1f7a4d", color: "white", padding: "25px", borderRadius: "14px", marginBottom: "25px" }}>
          <h1 style={{ margin: 0 }}>AYUSH Startup Registration Portal</h1>
          <p style={{ marginBottom: 0 }}>
            Startup registration, application tracking, and official approval system.
          </p>
        </div>

        {message && (
          <div style={{ backgroundColor: "#e8f5ee", padding: "12px", borderRadius: "8px", marginBottom: "20px", border: "1px solid #b7dfca" }}>
            {message}
          </div>
        )}

        {!isLoggedIn ? (
          <div style={{ backgroundColor: "white", padding: "25px", borderRadius: "14px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", maxWidth: "420px" }}>
            <h2>{isLogin ? "Login" : "Create Account"}</h2>

            {!isLogin && (
              <>
                <input style={inputStyle} type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />

                <select style={inputStyle} value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="startup">Startup</option>
                  <option value="official">Official</option>
                </select>
              </>
            )}

            <input style={inputStyle} type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />

            <input style={inputStyle} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

            <button style={buttonStyle} onClick={handleAuth}>
              {isLogin ? "Login" : "Signup"}
            </button>

            <button style={secondaryButton} onClick={() => setIsLogin(!isLogin)}>
              Switch to {isLogin ? "Signup" : "Login"}
            </button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: "20px" }}>
              <h2>
                Welcome, {currentUser?.name} ({currentUser?.role})
              </h2>
              <button style={secondaryButton} onClick={logout}>Logout</button>
            </div>

            {currentUser?.role === "startup" && (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "25px" }}>
                  <div style={{ backgroundColor: "white", padding: "25px", borderRadius: "14px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
                    <h2>Submit Application</h2>

                    <input style={inputStyle} type="text" placeholder="Startup Name" value={startupName} onChange={(e) => setStartupName(e.target.value)} />
                    <input style={inputStyle} type="text" placeholder="Founder Name" value={founderName} onChange={(e) => setFounderName(e.target.value)} />
                    <input style={inputStyle} type="text" placeholder="AYUSH Sector" value={sector} onChange={(e) => setSector(e.target.value)} />
                    <input style={inputStyle} type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
                    <input style={inputStyle} type="text" placeholder="Document Link" value={docLink} onChange={(e) => setDocLink(e.target.value)} />

                    <button style={buttonStyle} onClick={handleSubmitApplication}>Submit Application</button>
                  </div>

                  <div style={{ backgroundColor: "white", padding: "25px", borderRadius: "14px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
                    <h2>Dashboard</h2>

                    <button style={buttonStyle} onClick={fetchStats}>Load Dashboard</button>

                    {stats && (
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "20px" }}>
                        <div style={{ backgroundColor: "#eef7f2", padding: "15px", borderRadius: "10px" }}>
                          <h3>Total</h3>
                          <p>{stats.total}</p>
                        </div>
                        <div style={{ backgroundColor: "#fff8e6", padding: "15px", borderRadius: "10px" }}>
                          <h3>Pending</h3>
                          <p>{stats.pending}</p>
                        </div>
                        <div style={{ backgroundColor: "#e8f5ee", padding: "15px", borderRadius: "10px" }}>
                          <h3>Approved</h3>
                          <p>{stats.approved}</p>
                        </div>
                        <div style={{ backgroundColor: "#fdeaea", padding: "15px", borderRadius: "10px" }}>
                          <h3>Rejected</h3>
                          <p>{stats.rejected}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ backgroundColor: "white", padding: "25px", borderRadius: "14px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", marginTop: "25px" }}>
                  <h2>My Applications</h2>

                  <button style={buttonStyle} onClick={fetchMyApplications}>
                    View My Applications
                  </button>

                  {applications.map((app) => (
                    <div key={app._id} style={{ border: "1px solid #ddd", padding: "18px", marginTop: "12px", borderRadius: "10px", backgroundColor: "#fafafa" }}>
                      <h3>{app.startupName}</h3>
                      <p><b>Founder:</b> {app.founderName}</p>
                      <p><b>Sector:</b> {app.ayushSector}</p>
                      <p><b>Description:</b> {app.description}</p>
                      <p>
                       <b>Status:</b>{" "}
                        <span
                        style={{
                         padding: "5px 10px",
      borderRadius: "8px",
      color: "white",
      backgroundColor:
        app.status === "approved"
          ? "green"
          : app.status === "rejected"
          ? "red"
          : "orange",
    }}
  >
    {app.status}
  </span>
</p>
                      <p><b>Remarks:</b> {app.remarks || "No remarks yet"}</p>
                     
                      <p><b>Document:</b> <a href={app.documentLink} target="_blank" rel="noreferrer">Open Document</a></p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {currentUser?.role === "official" && (
              <div style={{ backgroundColor: "white", padding: "25px", borderRadius: "14px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
                <h2>Official Dashboard</h2>

                <button style={buttonStyle} onClick={fetchAllApplications}>
                  View All Applications
                </button>
                <br /><br />

{/* 🔥 ADD HERE */}
<input
  style={inputStyle}
  placeholder="Search by startup name"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>


                {allApplications
  .filter((app) =>
    app.startupName.toLowerCase().includes(search.toLowerCase())
  )
  .map((app) => (
                  <div key={app._id} style={{ border: "1px solid #ddd", padding: "18px", marginTop: "12px", borderRadius: "10px", backgroundColor: "#fafafa" }}>
                    <h3>{app.startupName}</h3>
                    <p><b>Founder:</b> {app.founderName}</p>
                    <p><b>Sector:</b> {app.ayushSector}</p>
                    <p><b>Description:</b> {app.description}</p>
<p>
  <b>Status:</b>{" "}
  <span
    style={{
      padding: "5px 10px",
      borderRadius: "8px",
      color: "white",
      backgroundColor:
        app.status === "approved"
          ? "green"
          : app.status === "rejected"
          ? "red"
          : "orange",
    }}
  >
    {app.status}
  </span>
</p>                    <p><b>Remarks:</b> {app.remarks || "No remarks yet"}</p>
                    <input
  style={inputStyle}
  type="text"
  placeholder="Enter remarks"
  value={remarksInput[app._id] || ""}
  onChange={(e) =>
    setRemarksInput({
      ...remarksInput,
      [app._id]: e.target.value,
    })
  }
/>
                    <p><b>Submitted By:</b> {app.submittedBy?.name} ({app.submittedBy?.email})</p>
                    <p><b>Document:</b> <a href={app.documentLink} target="_blank">Open Document</a></p>

                    <button
                      style={buttonStyle}
                      onClick={() => updateApplicationStatus(app._id, "approved")}
                    >
                      Approve
                    </button>

                    <button
                      style={rejectButton}
                      onClick={() => updateApplicationStatus(app._id, "rejected")}
                    >
                      Reject
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;