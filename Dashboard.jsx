import { Link } from "react-router-dom";
import "../styles/dashboard.css";

function Dashboard() {

  const role = localStorage.getItem("role");

  return (
    <div id="library-dashboard-page">

      <h1 className="dashboard-title">Library Dashboard</h1>

      {/* ✅ Admin Section moved to TOP */}
      {role === "admin" && (
        <div className="dashboard-section admin-section">
          <h3>Maintenance (Admin Only)</h3>
          <Link className="dashboard-link" to="/addbook">Add Book</Link>
          <Link className="dashboard-link" to="/membership">Add Membership</Link>
        </div>
      )}

      <div className="dashboard-section">
        <h3>Transactions</h3>
        <Link className="dashboard-link" to="/search">Search Book</Link>
        <Link className="dashboard-link" to="/issue">Issue Book</Link>
        <Link className="dashboard-link" to="/return">Return Book</Link>
      </div>

      <div className="dashboard-section">
        <h3>Reports</h3>
        <Link className="dashboard-link" to="/reports">Reports</Link>
      </div>

    </div>
  );
}

export default Dashboard;