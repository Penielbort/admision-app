import React, { useState } from "react";

const emptyForm = {
  fullName: "",
  phone: "",
  dob: "",
  grade: "",
  previousSchool: "",
  guardianName: "",
  guardianPhone: "",
  address: "",
  message: "",
};

function ApplyForm({ userEmail, onSubmitted }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.fullName || !form.grade) {
      setError("Please fill in your name and the grade you're applying for.");
      return;
    }

    const applications = JSON.parse(localStorage.getItem("applications")) || [];

    const newApplication = {
      ...form,
      id: Date.now(),
      email: userEmail,
      status: "Pending",
      submittedOn: new Date().toLocaleDateString(),
    };

    localStorage.setItem("applications", JSON.stringify([newApplication, ...applications]));
    onSubmitted();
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
          <input type="text" name="fullName" value={form.fullName} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>Phone Number</label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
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
          <textarea name="message" value={form.message} onChange={handleChange} rows="3" />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}

export default ApplyForm;
