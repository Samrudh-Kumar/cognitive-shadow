export default function Profile() {

  if (!localStorage.getItem("token")) {
    window.location.href = "/";
    return null;
  }

  return (
    <div className="page">

      <h1>Profile</h1>

      <div className="card">

        <h4>User Information</h4>

        <p>Email: Stored Securely</p>
        <p>Role: User</p>
        <p>Account: Active</p>

      </div>

    </div>
  );
}
