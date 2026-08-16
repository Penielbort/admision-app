import React, { useState, useEffect } from "react";

function Dashboard({ userEmail, onApplyAgain }) {
  const [myApplications, setMyApplications] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("applications")) || [];
    setMyApplications(all.filter((app) => app.email === userEmail));
  }, [userEmail]);

  // since there's no real backend, this just lets you simulate a status
  // change so the dashboard actually feels alive during testing
  function updateStatus(id, newStatus) {
    const all = JSON.parse(localStorage.getItem("applications")) || [];
    const updated = all.map((app) => (app.id === id ? { ...app, status: newStatus } : app));
    localStorage.setItem("applications", JSON.stringify(updated));
    setMyApplications(updated.filter((app) => app.email === userEmail));
  }

  return (
    <div className="page">
      <header>
        <h1>My Dashboard</h1>
        <p>Logged in as {userEmail}</p>
      </header>

      <button onClick={onApplyAgain}>Submit New Application</button>

      <section className="applications-list">
        {myApplications.length === 0 && <p>You haven't applied yet.</p>}

        {myApplications.map((app) => (
          <div key={app.id} className="application-card">
            <h3>{app.fullName}</h3>
            <p>Grade: {app.grade}</p>
            <p>Submitted: {app.submittedOn}</p>
            <p>
              Status: <span className={`status ${app.status.toLowerCase()}`}>{app.status}</span>
            </p>

            {/* demo only, a real school office would update this from their end */}
            <select value={app.status} onChange={(e) => updateStatus(app.id, e.target.value)}>
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Dashboard;
