
import { useState } from "react"
import "./login.css"

function Login({ onLogin }) {
  const [email, setEmail] = useState(
    () => localStorage.getItem("vaioraEmail") || ""
  )

  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const [rememberMe, setRememberMe] = useState(
    () => Boolean(localStorage.getItem("vaioraEmail"))
  )

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()

    setMessage("")
    setMessageType("")

    if (!email.trim() || !password) {
      setMessage("Please fill all fields")
      setMessageType("error")
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage("Please enter a valid email")
      setMessageType("error")
      return
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters")
      setMessageType("error")
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        "http://localhost:5000/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim(),
            password
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || "Login failed")
        setMessageType("error")
        return
      }

      if (rememberMe) {
        localStorage.setItem("vaioraEmail", email.trim())
      } else {
        localStorage.removeItem("vaioraEmail")
      }

      onLogin()

    } catch (error) {
      setMessage("Unable to connect to server")
      setMessageType("error")
    } finally {
      setLoading(false)
    }
  }

  function handleForgotPassword() {
    setMessage("Please contact support to reset your password.")
    setMessageType("info")
  }

  return (
    <div className="page">
      <div className="login-container">

        <div className="brand-icon">V</div>

        <h1 className="brand-name">VAIORA</h1>

        <p className="tagline">
          YOUR SPACE. YOUR EXPERIENCE.
        </p>

        <h2>Welcome Back</h2>

        <p className="subtitle">
          Sign in to continue your journey.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className="form-options">

            <label className="remember-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>

            <p
              className="forgot-password"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </p>

          </div>

          {message && (
            <p className={`message ${messageType}`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In →"}
          </button>

        </form>

        <p className="footer-text">
          Welcome to the world of VAIORA.
        </p>

      </div>
    </div>
  )
}

export default Login
