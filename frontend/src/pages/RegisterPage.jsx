import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { registerUser } from "../services/api"
import { useAuth } from "../context/AuthContext"
import Navbar from "../components/Navbar"

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", jobRole: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) return setError("Please fill all fields")
    setLoading(true)
    setError("")

    try {
      const { data } = await registerUser(form)
      login(data)
      navigate("/dashboard")
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed")
    }

    setLoading(false)
  }

  return (
    <div className="app-shell">
      <Navbar />
      <div className="auth-shell">
        <div className="card-shell panel glow-card p-6 sm:p-8">
          <div className="mb-6">
            <span className="eyebrow mb-4">Create Your Prep Space</span>
            <h2 className="mb-2 text-3xl font-bold">Create account</h2>
            <p className="prose-muted">
              Set up your profile once and start practice sessions tailored to your role and resume.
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

          {[
            { label: "Full name", key: "name", type: "text", ph: "Arjun Kumar", autoComplete: "off" },
            { label: "Email address", key: "email", type: "email", ph: "you@email.com", autoComplete: "off" },
            { label: "Password", key: "password", type: "password", ph: "Create a password", autoComplete: "new-password" },
            { label: "Target job role", key: "jobRole", type: "text", ph: "e.g. Software Engineer", autoComplete: "off" },
          ].map((field) => (
            <div key={field.key} className="mb-4">
              <label className="field-label">{field.label}</label>
              <input
                className="input-shell"
                placeholder={field.ph}
                type={field.type}
                name={`prepai-${field.key}`}
                autoComplete={field.autoComplete}
                value={form[field.key]}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
              />
            </div>
          ))}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="primary-button mt-3 w-full cursor-pointer disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create account ->"}
          </button>

          <p className="mt-5 text-center text-sm" style={{ color: "var(--muted)" }}>
            Already have an account?{" "}
            <Link to="/login" className="accent-text font-semibold no-underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
