import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>CampusCare</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/submit">Submit Complaint</Link>
        <Link to="/complaints">All Complaints</Link>
      </div>
    </nav>
  );
}

export default Navbar;
