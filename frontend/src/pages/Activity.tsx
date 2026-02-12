export default function Activity() {

  if (!localStorage.getItem("token")) {
    window.location.href = "/";
    return null;
  }

  return (
    <div className="page">

      <h1>Activity Log</h1>

      <div className="card">

        <p>🕒 10:30 AM — Login</p>
        <p>📊 11:00 AM — Dashboard Access</p>
        <p>🧠 11:40 AM — Cognitive Scan</p>
        <p>⚙️ 12:15 PM — Settings Update</p>

      </div>

    </div>
  );
}
