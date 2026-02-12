import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">

      <h2>🧠 Cognitive</h2>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/activity">Activity</Link>
      <Link to="/risk">Risk</Link>
      <Link to="/score">Score</Link>
      <Link to="/settings">Settings</Link>

    </div>
  );
}
