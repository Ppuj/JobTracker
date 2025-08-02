import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";


export default function JobForm({ onAddJob , jobToEdit ,onUpdateJob}) {
   const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    status: "",
    type: "",
  });
    useEffect(() => {
    if (jobToEdit) {
      setFormData({
        title: jobToEdit.title,
        company: jobToEdit.company,
        status: jobToEdit.status,
        type: jobToEdit.type || "",
      });
    }
  }, [jobToEdit]);
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.company) return;
    if (jobToEdit) {
      onUpdateJob({ ...formData, index: jobToEdit.index });
    } else {
      onAddJob(formData);
    }
     setSuccessMessage("✅ Job added successfully!");
    setTimeout(() => setSuccessMessage(""), 1500);                // Hide the message after 2.5 seconds
    setFormData({ title: "", company: "", status: "", type: "" });
    setTimeout(()=>navigate('/'),2000)
  };


  return (
    <form onSubmit={handleSubmit} className="p-3">
       {successMessage && (
        <div className="alert alert-success fw-semibold text-center" role="alert">
          {successMessage}
        </div>
      )}
      <div className="mb-3">
        <label className="form-label fw-semibold text-secondary">Job Title</label>
        <input
          className="form-control"
          name="title"
          value={formData.title}
          onChange={handleInputChange}
          placeholder="e.g. Frontend Dev"
        />
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold text-secondary">Company</label>
        <input
          className="form-control"
          name="company"
          value={formData.company}
          onChange={handleInputChange}
          placeholder="Company Name"
        />
      </div>

      <div className="mb-4">
        <label className="form-label fw-semibold text-secondary">Status</label>
        <select
          className="form-select"
          name="status"
          value={formData.status}
          onChange={handleInputChange}
        >
          <option value="">Select status</option>
          <option value="applied">Applied</option>
          <option value="interviewed">Interviewed</option>
          <option value="offered">Offered</option>
        </select>
      </div>

      <div className="d-flex justify-content-center gap-3">
        <button type="submit"
          className="btn px-4 fw-bold"
          style={{
            background: "linear-gradient(to right, #2B436D, #3B5E93, #5F8AC7)",
            color: "white",
          }}
        >
          {jobToEdit ? "✏️ Update Job" : "➕ Add Job"}
        </button>
        <Link
          to="/"
          className="btn px-4 fw-bold"
          style={{
            background: "linear-gradient(to right, #2B436D, #3B5E93, #5F8AC7)",
            color: "white",
          }}
        >
          📊 View Dashboard
        </Link>
      </div>
    </form>
  );
}
