export default function Dashboard() {
  return (
    <div className="page">

      <h1>Dashboard</h1>
      <p>Real-time Cognitive Monitoring</p>

      <div className="cards">

        <div className="card">
          <h4>User</h4>
          <p>Active</p>
        </div>

        <div className="card">
          <h4>Cognitive Score</h4>
          <p>87%</p>
        </div>

        <div className="card">
          <h4>Risk Level</h4>
          <p>Low</p>
        </div>

        <div className="card">
          <h4>Status</h4>
          <p>Stable</p>
        </div>

      </div>

    </div>
  );
}
