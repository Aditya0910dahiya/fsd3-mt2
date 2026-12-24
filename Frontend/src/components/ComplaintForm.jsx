import { useState } from "react";
import { createComplaint } from "../services/complaint.service";

function ComplaintForm() {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    category: "Classroom",
    location: "",
    description: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createComplaint(formData);
      setMessage("Complaint submitted successfully!");

      setFormData({
        studentName: "",
        rollNumber: "",
        email: "",
        category: "Classroom",
        location: "",
        description: "",
      });
    } catch (error) {
      setMessage(error.message || "Failed to submit complaint.");
    }
  };

  return (
    <form className="complaint-form" onSubmit={handleSubmit}>
      <input name="studentName" placeholder="Student Name" value={formData.studentName} onChange={handleChange} required />
      <input name="rollNumber" placeholder="Roll Number" value={formData.rollNumber} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />

      <select name="category" value={formData.category} onChange={handleChange}>
        {["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"].map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>

      <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
      <textarea name="description" placeholder="Describe your complaint" value={formData.description} onChange={handleChange} required />

      <button type="submit">Submit Complaint</button>

      {message && <p>{message}</p>}
    </form>
  );
}

export default ComplaintForm;
