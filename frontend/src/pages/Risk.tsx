export default function Risk() {

  if (!localStorage.getItem("token")) {
    window.location.href = "/";
    return null;
  }

  return (
    <div className="page">

      <h1>Risk Monitor</h1>

      <div className="card-grid">

        <div className="card">
          <h4>Threats</h4>
          <p>1 Detected</p>
        </div>

        <div className="card">
          <h4>Anomalies</h4>
          <p>0</p>
        </div>

        <div className="card">
          <h4>Prediction</h4>
          <p>Safe</p>
        </div>

      </div>

    </div>
  );
}
