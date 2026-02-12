import { useNavigate } from "react-router-dom";

export default function Topbar() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="topbar">

      <h3>AI Security Platform</h3>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>

    </div>
  );
}
