import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function ComplaintList({ complaints, onDelete }) {
  if (complaints.length === 0) {
    return <p>No complaints found.</p>;
  }

  return (
    <div className="complaint-list">
      {complaints.map((complaint) => (
        <div className="complaint-card" key={complaint._id}>
          <h3>{complaint.category}</h3>

          <p><strong>Student:</strong> {complaint.studentName}</p>
          <p><strong>Roll Number:</strong> {complaint.rollNumber}</p>
          <p><strong>Location:</strong> {complaint.location}</p>
          <p><strong>Description:</strong> {complaint.description}</p>

          <StatusBadge status={complaint.status} />

          <div className="card-actions">
            <Link to={`/complaints/${complaint._id}`}>View Details</Link>

            <button onClick={() => onDelete(complaint._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ComplaintList;
