import { useEffect, useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import BarChart from "./BarChart"; // New BarChart component
import PieChart from "./PieChart"; // New PieChart component
import Table from "./Table";


export default function Dashboard({ jobs, setJobs, onDelete, jobToEdit, setJobToEdit }) {
    const [viewMode, setViewMode] = useState("dashboard");
     const navigate = useNavigate();

    useEffect(() => {
        const storedJobs = JSON.parse(localStorage.getItem("jobData")) || [];
        setJobs(storedJobs);
    }, [setJobs]);
    
     const handleEdit = (index) => {
    setJobToEdit({ ...jobs[index], index });
    navigate("/job"); // 👉 redirect to JobForm
  };
    const statusCount = {
        applied: jobs.filter((j) => j.status === "applied").length,
        interviewed: jobs.filter((j) => j.status === "interviewed").length,
        offered: jobs.filter((j) => j.status === "offered").length,
    };

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <Link to="/job" className="btn" style={{background: "linear-gradient(to right, #2B436D, #3B5E93, #5F8AC7)",
                        color: "white", }}>
                    ⬅️ Back to Add JobForm
                </Link>

                <select className="form-select w-auto"  value={viewMode} onChange={(e) => setViewMode(e.target.value)}>
                    <option value="dashboard">Dashboard</option>
                    <option value="bar">Bar Chart</option>
                    <option value="pie">Pie Chart</option>
                </select>
            </div>

            {/* Render Based on Dropdown */}
            {viewMode === "dashboard" && (
                <>
                    <h2 className="text-center mb-4 fw-bold">📊 Dashboard Overview</h2>
                    <div className="row text-center mb-5">
                        <div className="col-md-4 mb-3">
                            <div className="card shadow bg-primary text-white">
                                <div className="card-body">
                                    <h5 className="card-title">Applied</h5>
                                    <p className="display-6 fw-bold">{statusCount.applied}</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-3">
                            <div className="card shadow bg-success text-white">
                                <div className="card-body">
                                    <h5 className="card-title">Interviewed</h5>
                                    <p className="display-6 fw-bold">{statusCount.interviewed}</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-3">
                            <div className="card shadow bg-warning text-dark">
                                <div className="card-body">
                                    <h5 className="card-title">Offered</h5>
                                    <p className="display-6 fw-bold">{statusCount.offered}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {viewMode === "bar" && <BarChart jobs={jobs} />}
            {viewMode === "pie" && <PieChart jobs={jobs} />}

            {/* Job Table (Always Visible) */}
            <Table jobs={jobs}  onDelete={onDelete}  onEdit={handleEdit}  />
           
        </div>
    );
}

