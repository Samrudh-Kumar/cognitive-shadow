import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://127.0.0.1:8000";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ---------------- LOGIN ----------------

  const login = async () => {
    if (!email || !password) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const form = new FormData();
      form.append("username", email);
      form.append("password", password);

      const res = await fetch(`${API}/login`, {
        method: "POST",
        body: form,
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage("❌ Invalid credentials");
        setLoading(false);
        return;
      }

      if (remember) {
        localStorage.setItem("token", data.access_token);
      } else {
        sessionStorage.setItem("token", data.access_token);
      }

      setMessage("✅ Login successful");

      setTimeout(() => {
        navigate("/dashboard");
      }, 800);

    } catch {
      setMessage("❌ Server unreachable");
    }

    setLoading(false);
  };

  // ---------------- REGISTER ----------------

  const register = async () => {

    if (!email || !password) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(`${API}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.detail || "❌ User already exists");
        setLoading(false);
        return;
      }

      setMessage("✅ Registered! Now login.");

    } catch {
      setMessage("❌ Server unreachable");
    }

    setLoading(false);
  };

  // ---------------- ENTER KEY ----------------

  const handleKey = (e: any) => {
    if (e.key === "Enter") login();
  };

  // ---------------- UI ----------------

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Cognitive Shadow</h1>
        <p className="subtitle">
          AI-Powered Security Platform
        </p>

        {message && (
          <div className="alert">
            {message}
          </div>
        )}

        {/* Email */}
        <div className="field">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={handleKey}
            required
          />
          <label>Email</label>
        </div>

        {/* Password */}
        <div className="field">

          <input
            type={showPass ? "text" : "password"}
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={handleKey}
            required
          />

          <label>Password</label>

          <span
            className="eye"
            onClick={() => setShowPass(!showPass)}
          >
            {showPass ? "🙈" : "👁️"}
          </span>

        </div>

        {/* Remember */}
        <div className="options">

          <label>
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
            />
            Remember me
          </label>

          <span className="forgot">
            Forgot password?
          </span>

        </div>

        {/* Buttons */}
        <button
          className="btn primary"
          onClick={login}
          disabled={loading}
        >
          {loading ? "Authenticating..." : "Login"}
        </button>

        <button
          className="btn secondary"
          onClick={register}
          disabled={loading}
        >
          Register
        </button>

      </div>

    </div>
  );
}
