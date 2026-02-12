export default function Settings() {

  if (!localStorage.getItem("token")) {
    window.location.href = "/";
    return null;
  }

  return (
    <div className="page">

      <h1>Settings</h1>

      <div className="card">

        <h4>Preferences</h4>

        <p>✔ Notifications Enabled</p>
        <p>✔ AI Monitoring Active</p>
        <p>✔ Secure Mode ON</p>

        <button style={{ marginTop: "15px" }}>
          Update Settings
        </button>

      </div>

    </div>
  );
}
