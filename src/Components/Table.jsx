export default function Table({ jobs, onDelete ,onEdit }) {
    return (
        <>
            <h4 className="mb-3 fw-semibold">📋 Job List</h4>
            <div className="table-responsive">
                {jobs.length === 0 ? (
                    <div className="alert alert-info text-center fw-semibold" role="alert">
                        🚫 No jobs found. Please add some job details.
                    </div>
                ) : (
                    <table className="table table-striped table-hover align-middle">
                        <thead className="table-dark">
                            <tr>
                                <th>Title</th>
                                <th>Company</th>
                                <th>Status</th>
                                <th>Edit</th>
                                <th>Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {jobs.map((job, index) => (
                                <tr key={index}>
                                    <td>{job.title}</td>
                                    <td>{job.company}</td>
                                    <td>
                                        <span className={`badge bg-${getStatusColor(job.status)}`}>
                                            {job.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="btn btn-sm" style={{ background: "linear-gradient(to right, #2B436D, #3B5E93, #5F8AC7)", color: "white" }}
                                        onClick={() => onEdit(index)}>
                                            Edit
                                        </button>
                                    </td>
                                    <td>
                                        <button className="btn btn-sm" style={{ background: "linear-gradient(to right, #8B0000, #B22222, #DC143C)", color: "white" }}
                                        onClick={() => onDelete(index)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </>
    );
}

function getStatusColor(status) {
    switch (status) {
        case "interviewed":
            return "success";
        case "applied":
            return "primary";
        case "offered":
            return "warning";
        default:
            return "secondary";
    }
}
