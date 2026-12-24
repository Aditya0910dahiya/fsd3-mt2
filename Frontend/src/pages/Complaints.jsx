import { useEffect, useState } from "react";
import { getComplaints, deleteComplaint } from "../services/complaint.service";
import ComplaintList from "../components/ComplaintList";

const CATEGORIES = [
  "All",
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

const STATUSES = ["All", "Pending", "In Progress", "Resolved"];

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [searchRoll, setSearchRoll] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getComplaints()
      .then((data) => {
        if (active) {
          setComplaints(Array.isArray(data) ? data : []);
          setError("");
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "Failed to load complaints.");
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this complaint?")) {
      try {
        await deleteComplaint(id);
        setComplaints((prev) => prev.filter((item) => item._id !== id));
      } catch (err) {
        setError(err.message || "Failed to delete complaint.");
      }
    }
  };

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesRoll = complaint.rollNumber
      ?.toLowerCase()
      .includes(searchRoll.trim().toLowerCase());
    const matchesCategory =
      categoryFilter === "All" || complaint.category === categoryFilter;
    const matchesStatus =
      statusFilter === "All" || complaint.status === statusFilter;
    return matchesRoll && matchesCategory && matchesStatus;
  });

  return (
    <div className="page">
      <h1>All Complaints</h1>

      <div className="filters-bar">
        <input
          type="text"
          placeholder="Search by roll number..."
          value={searchRoll}
          onChange={(e) => setSearchRoll(e.target.value)}
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status === "All" ? "All Statuses" : status}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="error-text">{error}</p>}

      <ComplaintList complaints={filteredComplaints} onDelete={handleDelete} />
    </div>
  );
}

export default Complaints;
