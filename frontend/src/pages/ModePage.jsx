import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { startInterview } from "../services/api"
import Navbar from "../components/Navbar"
import { readStorageJson } from "../utils/storage"

export default function ModePage() {
  const [mode, setMode] = useState("voice")
  const [count, setCount] = useState(6)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const setup = readStorageJson("prepai_setup", {})

  const handleStart = async () => {
    setLoading(true)
    setError("")

    try {
      const { data } = await startInterview({
        type: setup.type || "Technical",
        difficulty: setup.difficulty || "Medium",
        jobRole: setup.jobRole || "Software Engineer",
        resumeText: setup.resumeText || "",
        resumeName: setup.resumeName || "",
        mode,
        count,
      })
      localStorage.setItem("prepai_interview", JSON.stringify(data))
      localStorage.setItem("prepai_mode", mode)
      navigate("/interview")
    } catch {
      setError("Failed to start interview. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page-shell page-shell--compact">
        <div className="stepper mb-5">
          {["Account", "Setup", "Mode", "Interview"].map((step, index) => (
            <div key={step} className="flex items-center gap-3">
              <span className={`step-pill ${index < 2 ? "complete" : index === 2 ? "active" : ""}`}>
                {index < 2 ? "Done" : `0${index + 1}`} {step}
              </span>
              {index < 3 && <div className="stepper-separator" />}
            </div>
          ))}
        </div>

        <div className="panel mode-page-card p-5 sm:p-7">
          <div className="mode-page-header mb-6">
            <div>
              <span className="eyebrow mb-4">Delivery Mode</span>
              <h2 className="mb-2 text-3xl font-bold sm:text-4xl">Choose how you want to practice</h2>
            </div>
            <p className="prose-muted">
              Pick a response style, confirm the session details, and start your interview.
            </p>
          </div>

          {error && (
            <div
              className="mb-5 rounded-2xl border px-4 py-3 text-sm"
              style={{
                borderColor: "rgba(255, 123, 148, 0.28)",
                background: "rgba(255, 123, 148, 0.08)",
                color: "#ffd3dc",
              }}
            >
              {error}
            </div>
          )}

          <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {[
              {
                value: "voice",
                title: "Voice mode",
                desc: "Hear the question and answer with your microphone.",
                meta: "Best for live practice",
              },
              {
                value: "text",
                title: "Text mode",
                desc: "Read and reply with structured written answers.",
                meta: "Best for careful review",
              },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setMode(option.value)}
                className={`option-card mode-option-card cursor-pointer ${mode === option.value ? "selected" : ""}`}
              >
                <div className="mode-option-card__top">
                  <p className="text-xl font-bold">{option.title}</p>
                  {mode === option.value && <div className="status-badge accent">Selected</div>}
                </div>
                <p className="text-sm" style={{ color: "var(--muted)" }}>
                  {option.desc}
                </p>
                <div className="status-badge primary">{option.meta}</div>
              </button>
            ))}
          </div>

          <div className="mode-page-grid mb-6">
            <div className="panel-soft mode-count-card p-5">
              <label className="field-label">Number of questions</label>
              <div className="mb-4 flex flex-wrap items-center gap-4">
                <button onClick={() => setCount(Math.max(2, count - 1))} className="ghost-button cursor-pointer">
                  -
                </button>
                <span className="text-4xl font-bold">{count}</span>
                <button onClick={() => setCount(Math.min(10, count + 1))} className="ghost-button cursor-pointer">
                  +
                </button>
              </div>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                About {count * 2} minutes of interview time.
              </p>
            </div>

            <div className="panel-soft mode-summary-card p-5">
              <p className="field-label">Interview summary</p>
              {[
                ["Type", setup.type || "Technical"],
                ["Difficulty", setup.difficulty || "Medium"],
                ["Role", setup.jobRole || "Software Engineer"],
                ["Mode", mode],
                ["Questions", count],
                ["Format", mode === "voice" ? "Spoken answer" : "Written answer"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between border-b py-2.5 text-sm last:border-0"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span style={{ color: "var(--muted)" }}>{label}</span>
                  <span className="font-medium capitalize">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mode-footer">
            <div className="panel-soft mode-source-card p-4">
              <p className="field-label">Resume source</p>
              <p className="text-sm" style={{ color: "var(--muted-soft)" }}>
                {setup.resumeName || "Pasted resume text"}
              </p>
            </div>

            <button
              onClick={handleStart}
              disabled={loading}
              className="primary-button cursor-pointer disabled:opacity-60"
            >
              {loading ? "Starting interview..." : "Start Interview ->"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
