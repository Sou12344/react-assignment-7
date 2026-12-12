import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { evaluatePasswordStrength } from "../utils/authUtils";

function Login() {
  const {
    login,
    logout,
    user,
    token,
    isAuthenticated,
    rememberedUsername,
    clearRememberedUser,
  } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from || "/";

  const [username, setUsername] = useState(rememberedUsername || "");
  const [password, setPassword] = useState("");
  const [rememberUser, setRememberUser] = useState(Boolean(rememberedUsername));
  const [error, setError] = useState("");

  useEffect(() => {
    if (rememberedUsername && !username) {
      setUsername(rememberedUsername);
      setRememberUser(true);
    }
  }, [rememberedUsername, username]);

  const strength = evaluatePasswordStrength(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login({
      username,
      password,
      rememberUser,
    });

    if (!result.ok) {
      setError(result.error);
      return;
    }

    setError("");
    navigate(redirectPath, { replace: true });
  };

  return (
    <section className="page-section auth-page">
      <div className="page-header">
        <div>
          <h1>Authentication &amp; Session</h1>
          <p>Sign in with simulated JWT token, password strength check &amp; Remember User</p>
        </div>
      </div>

      {isAuthenticated && (
        <div className="session-card">
          <div className="session-header">
            <div>
              <h2>Active Session</h2>
              <p>
                Signed in as <strong>{user?.username}</strong>
              </p>
            </div>
            <button type="button" className="delete-btn" onClick={logout}>
              Logout
            </button>
          </div>

          <div className="jwt-box">
            <span className="jwt-label">Simulated JWT Token (stored in localStorage)</span>
            <code className="jwt-token">{token}</code>
          </div>
        </div>
      )}

      <form className="task-form login-form" onSubmit={handleSubmit} noValidate>
        <h2>{isAuthenticated ? "Switch Account / Re-authenticate" : "Login"}</h2>

        {error && <p className="form-error">{error}</p>}

        <div className="form-group">
          <div className="label-row">
            <label htmlFor="login-username">Username *</label>
            {rememberedUsername && (
              <button
                type="button"
                className="text-action-btn"
                onClick={() => {
                  clearRememberedUser();
                  setUsername("");
                  setRememberUser(false);
                }}
              >
                Clear Remembered ({rememberedUsername})
              </button>
            )}
          </div>
          <input
            id="login-username"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="login-password">Password *</label>
          <input
            id="login-password"
            type="password"
            placeholder="e.g., TaskPass123!"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
          />

          <div className="strength-meter-wrap">
            <div className="strength-header">
              <span>Password Strength:</span>
              <strong className={`strength-text strength-${strength.level}`}>
                {strength.label}
              </strong>
            </div>
            <div className="strength-bars">
              <span
                className={`strength-bar ${
                  strength.level !== "none" ? `active-${strength.level}` : ""
                }`}
              />
              <span
                className={`strength-bar ${
                  strength.level === "medium" || strength.level === "strong"
                    ? `active-${strength.level}`
                    : ""
                }`}
              />
              <span
                className={`strength-bar ${
                  strength.level === "strong" ? "active-strong" : ""
                }`}
              />
            </div>
            <p className="strength-hint">{strength.hint}</p>
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={rememberUser}
            onChange={(e) => setRememberUser(e.target.checked)}
          />
          <span>Remember User in localStorage</span>
        </label>

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            Login &amp; Generate JWT
          </button>
        </div>
      </form>
    </section>
  );
}

export default Login;