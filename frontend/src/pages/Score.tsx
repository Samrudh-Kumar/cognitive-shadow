export default function Score() {

  if (!localStorage.getItem("token")) {
    window.location.href = "/";
    return null;
  }

  return (
    <div className="page">

      <h1>Cognitive Score</h1>

      <div className="card">

        <h4>Overall Performance</h4>

        <p style={{ fontSize: "28px", color: "#3b82f6" }}>
          87 / 100
        </p>

        <p>Excellent Stability</p>

      </div>

    </div>
  );
}
