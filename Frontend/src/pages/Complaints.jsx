import { useEffect, useState } from "react";
import { getComplaints, deleteComplaint } from "../services/complaint.service";
import ComplaintList from "../components/ComplaintList";

function Complaints() {
  const [complaints, setComplaints] = useState([]);

  const loadComplaints = async () => {
    const data = await getComplaints();
    setComplaints(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this complaint?")) {
      await deleteComplaint(id);
      loadComplaints();
    }
  };

  return (
    <div className="page">
      <h1>All Complaints</h1>
      <ComplaintList complaints={complaints} onDelete={handleDelete} />
    </div>
  );
}

export default Complaints;
