import React, { useState, useEffect } from "react";

// empty form we reset to after every submit
const emptyForm = {
  fullName: "",
  email: "",
  phone: "",
  dob: "",
  grade: "",
  previousSchool: "",
  guardianName: "",
  guardianPhone: "",
  address: "",
  message: "",
};

function App() {
  const [form, setForm] = useState(emptyForm);
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  // load anything saved before, so a page refresh doesn't wipe the list
  useEffect(() => {
    const saved = localStorage.getItem("applications");
    if (saved) {
      setApplications(JSON.parse(saved));
    }
  }, []);

  // keep localStorage in sync whenever the list changes
  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // quick check, nothing fancy, just make sure the important fields are filled
    if (!form.fullName || !form.email || !form.grade) {
      setError("Please fill in your name, email, and the grade you're applying for.");
      return;
    }

    const newApplication = {
      ...form,
      id: Date.now(),
      submittedOn: new Date().toLocaleDateString(),
    };

    setApplications([newApplication, ...applications]);
    setForm(emptyForm);
    setError("");
  }

  function handleRemove(id) {
    const updated = applications.filter((app) => app.id !== id);
    setApplications(updated);
  }

  return (
    <div className="page">
      <header>
        <h1>Greenfield High School</h1>
        <p>Admission Application Form</p>
      </header>

      <form onSubmit={handleSubmit} className="admission-form">
        <div className="form-row">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="e.g. John Mensah"
          />
        </div>

        <div className="form-row">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="e.g. john@example.com"
          />
        </div>

        <div className="form-row">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. 024xxxxxxx"
          />
        </div>

        <div className="form-row">
          <label>Date of Birth</label>
          <input type="date" name="dob" value={form.dob} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>Grade Applying For</label>
          <select name="grade" value={form.grade} onChange={handleChange}>
            <option value="">-- Select Grade --</option>
            <option value="JHS 1">JHS 1</option>
            <option value="JHS 2">JHS 2</option>
            <option value="JHS 3">JHS 3</option>
            <option value="SHS 1">SHS 1</option>
            <option value="SHS 2">SHS 2</option>
            <option value="SHS 3">SHS 3</option>
          </select>
        </div>

        <div className="form-row">
          <label>Previous School</label>
          <input
            type="text"
            name="previousSchool"
            value={form.previousSchool}
            onChange={handleChange}
            placeholder="Name of last school attended"
          />
        </div>

        <div className="form-row">
          <label>Guardian Name</label>
          <input
            type="text"
            name="guardianName"
            value={form.guardianName}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label>Guardian Phone</label>
          <input
            type="tel"
            name="guardianPhone"
            value={form.guardianPhone}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label>Home Address</label>
          <input type="text" name="address" value={form.address} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>Additional Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="3"
            placeholder="Anything else we should know?"
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit">Submit Application</button>
      </form>

      <section className="applications-list">
        <h2>Submitted Applications ({applications.length})</h2>

        {applications.length === 0 && <p>No applications yet.</p>}

        {applications.map((app) => (
          <div key={app.id} className="application-card">
            <h3>{app.fullName}</h3>
            <p>Email: {app.email}</p>
            <p>Grade: {app.grade}</p>
            <p>Submitted: {app.submittedOn}</p>
            <button onClick={() => handleRemove(app.id)}>Remove</button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
