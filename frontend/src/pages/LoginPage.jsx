import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { loginUser } from "../services/api"
import { useAuth } from "../context/AuthContext"
import Navbar from "../components/Navbar"

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async () => {
    if (!form.email || !form.password) return setError("Please fill all fields")
    setLoading(true)
    setError("")

    try {
      const { data } = await loginUser(form)
      login(data)
      navigate("/dashboard")
    } catch (err) {
      setError(err.response?.data?.message || "Login failed")
    }

    setLoading(false)
  }

  return (
    <div className="app-shell">
      <Navbar />
      <div className="auth-shell">
        <div className="card-shell panel glow-card p-6 sm:p-8">
          <div className="mb-6">
            <span className="eyebrow mb-4">Midnight Pro Access</span>
            <h2 className="mb-2 text-3xl font-bold">Welcome back</h2>
            <p className="prose-muted">
              Sign in to continue your resume-based interview practice with voice guidance and detailed scoring.
            </p>
          </div>

          {error && (
            <div
              className="mb-4 rounded-2xl border px-4 py-3 text-center text-sm"
              style={{
                borderColor: "rgba(255, 123, 148, 0.28)",
                background: "rgba(255, 123, 148, 0.08)",
                color: "#ffd3dc",
              }}
            >
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="field-label">Email address</label>
            <input
              className="input-shell"
              placeholder="you@email.com"
              type="email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="mb-6">
            <label className="field-label">Password</label>
            <input
              className="input-shell"
              placeholder="Enter your password"
              type="password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="primary-button w-full cursor-pointer disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login ->"}
          </button>

          <p className="mt-5 text-center text-sm" style={{ color: "var(--muted)" }}>
            Don&apos;t have an account?{" "}
            <Link to="/register" className="accent-text font-semibold no-underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
