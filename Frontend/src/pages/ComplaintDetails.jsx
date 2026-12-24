import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getComplaintById, updateComplaint } from "../services/complaint.service";
import StatusBadge from "../components/StatusBadge";

function ComplaintDetails() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);

  useEffect(() => {
    getComplaintById(id).then(setComplaint).catch(console.error);
  }, [id]);

  const handleStatusChange = async (e) => {
    const updated = await updateComplaint(id, { status: e.target.value });
    setComplaint(updated);
  };

  if (!complaint) return <div className="page"><p>Loading complaint...</p></div>;

  return (
    <div className="page">
      <h1>Complaint Details</h1>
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
