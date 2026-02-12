import { useState } from "react";
import "./App.css";

const API = "http://127.0.0.1:8000";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function register() {
    setError("");
    setSuccess("");

    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.detail || "Register failed");
    } else {
      setSuccess("Registered successfully. Login now.");
    }
  }

  async function login() {
    setError("");
    setSuccess("");

    const form = new URLSearchParams();
    form.append("username", email);
    form.append("password", password);

    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form,
    });

    const data = await res.json();

    if (!res.ok) {
      setError("Invalid credentials");
    } else {
      localStorage.setItem("token", data.access_token);
      setToken(data.access_token);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  /* ======================
     DASHBOARD
  ====================== */

  if (token) {
    return (
      <div className="app">

        <div className="hero">
          <h1>Cognitive Shadow</h1>

          <p>
            Your personal <span>AI cognitive assistant</span> for
            behavior tracking, security analysis and mental insights.
          </p>
        </div>

        <div className="auth">
          <div className="card">

            <h2>Dashboard</h2>

            <p>Authenticated ✅</p>

            <button onClick={logout}>
              Logout
            </button>

          </div>
        </div>

      </div>
    );
  }

  /* ======================
     AUTH PAGE
  ====================== */

  return (
    <div className="app">

      {/* LEFT */}

      <div className="hero">

        <h1>Cognitive Shadow</h1>

        <p>
          Advanced <span>AI-powered</span> system for user behavior
          analysis, security prediction and intelligent automation.
        </p>

      </div>

      {/* RIGHT */}

      <div className="auth">

        <div className="card">

          <h2>Login / Register</h2>

          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={login}>
            Login
          </button>

          <button onClick={register}>
            Register
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;
