import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import JobForm from "./Components/JobForm";
import Dashboard from "./Components/Dashboard";
import { useNavigate } from "react-router-dom";

export default function App() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [jobToEdit, setJobToEdit] = useState(null);
  // Load from localStorage on mount
  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobData")) || [];
    setJobs(storedJobs);
  }, []);

  // Save to localStorage when jobs change
  useEffect(() => {
    localStorage.setItem("jobData", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => {
    setJobs([...jobs, job]);
  };
  const handleDelete = (indexToDelete) => {
    const updatedJobs = jobs.filter((_, index) => index !== indexToDelete);
    setJobs(updatedJobs);
  };
  const updateJob = (updatedJob) => {
    const updatedJobs = jobs.map((job, idx) =>
      idx === updatedJob.index ? updatedJob : job
    );
    setJobs(updatedJobs);
    setJobToEdit(null); // reset edit state
  };


  return (
    <>
      <div
        className="sticky-top text-white text-center py-4 w-100 shadow"
        style={{
          background: "linear-gradient(to right, #2B436D, #3B5E93, #5F8AC7)",
          zIndex: 1030,
        }}
      >
        <h1 className="fw-bold display-5 m-0 d-flex justify-content-center align-items-center">
          <i className="bi bi-briefcase-fill me-3"></i>Job Tracker
        </h1>
      </div>

      <div className="container py-5">
        <Routes>
          <Route
            path="/job"
            element={
              <div className="d-flex justify-content-center">
                <div className="card shadow border-0 p-4">
                  <JobForm
                    onAddJob={addJob} onUpdateJob={updateJob} jobToEdit={jobToEdit} 
                  />
                </div>
              </div>
            }
          />
          <Route path="/" element={<Dashboard jobs={jobs} setJobs={setJobs} onDelete={handleDelete}  jobToEdit={jobToEdit}
      setJobToEdit={setJobToEdit} />} />
        </Routes>
      </div>
    </>
  );
}
