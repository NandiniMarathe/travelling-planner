import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        ✈️ Travel AI
      </div>

      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/create-trip">Generate Trip</Link>
      </div>
    </nav>
  );
}

export default Navbar;