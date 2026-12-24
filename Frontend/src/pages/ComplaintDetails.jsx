import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getComplaintById, updateComplaint } from "../services/complaint.service";
import StatusBadge from "../components/StatusBadge";

function ComplaintDetails() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getComplaintById(id)
      .then((data) => {
        if (active) {
          setComplaint(data);
          setError("");
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "Failed to load complaint.");
        }
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleStatusChange = async (e) => {
    try {
      const updated = await updateComplaint(id, { status: e.target.value });
      setComplaint(updated);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to update complaint status.");
    }
  };

  if (error && !complaint) {
    return (
      <div className="page">
        <p className="error-text">{error}</p>
      </div>
    );
  }

  if (!complaint) return <div className="page"><p>Loading complaint...</p></div>;

  return (
    <div className="page">
      <h1>Complaint Details</h1>
      {error && <p className="error-text">{error}</p>}
      <p><strong>Student:</strong> {complaint.studentName}</p>
      <p><strong>Roll Number:</strong> {complaint.rollNumber}</p>
      <p><strong>Email:</strong> {complaint.email}</p>
      <p><strong>Category:</strong> {complaint.category}</p>
      <p><strong>Location:</strong> {complaint.location}</p>
      <p><strong>Description:</strong> {complaint.description}</p>
      <p><strong>Status:</strong> <StatusBadge status={complaint.status} /></p>

      <label>Update Status: </label>
      <select value={complaint.status} onChange={handleStatusChange}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>
    </div>
  );
}

export default ComplaintDetails;
