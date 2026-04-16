import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import { parseResumeFile } from "../services/api"

const baseSetup = {
  type: "Technical",
  difficulty: "Medium",
  jobRole: "",
  resumeText: "",
  resumeName: "",
}

export default function SetupPage() {
  const [setup, setSetup] = useState(baseSetup)
  const [error, setError] = useState("")
  const [uploadMessage, setUploadMessage] = useState("")
  const [uploading, setUploading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    localStorage.removeItem("prepai_setup")
    setSetup(baseSetup)
  }, [])

  const updateSetup = (patch) => {
    setSetup((current) => ({ ...current, ...patch }))
  }

  const handleResumeUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    updateSetup({ resumeName: file.name })
    setUploadMessage("")
    setError("")
    setUploading(true)

    try {
      const formData = new FormData()
      formData.append("resume", file)
      const { data } = await parseResumeFile(formData)

      updateSetup({
        resumeName: data.resumeName || file.name,
        resumeText: data.resumeText || "",
      })
      setUploadMessage(`Resume extracted from ${file.name}`)
    } catch (err) {
      setError(err.response?.data?.message || "We could not parse that file. Try another resume or paste the content below.")
    } finally {
      setUploading(false)
    }
  }

  const handleNext = () => {
    if (!setup.jobRole.trim()) {
      setError("Please enter your target job role")
      return
    }

    if (!setup.resumeText.trim()) {
      setError("Upload a text resume or paste your resume content so questions can be tailored to it")
      return
    }

    localStorage.setItem("prepai_setup", JSON.stringify(setup))
    navigate("/mode")
  }

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page-shell page-shell--narrow">
        <div className="stepper mb-5">
          {["Account", "Setup", "Mode", "Interview"].map((step, index) => (
            <div key={step} className="flex items-center gap-3">
              <span className={`step-pill ${index < 1 ? "complete" : index === 1 ? "active" : ""}`}>
                {index < 1 ? "Done" : `0${index + 1}`} {step}
              </span>
              {index < 3 && <div className="stepper-separator" />}
            </div>
          ))}
        </div>

        <div className="panel p-5 sm:p-6">
          <div className="mb-5">
            <span className="eyebrow mb-4">Resume-Based Setup</span>
            <h2 className="mb-2 text-3xl font-bold">Build your interview brief</h2>
            <p className="prose-muted">
              PrepAI will use your resume text to ask much more relevant questions about your real projects,
              achievements, and decisions.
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

          <div className="mb-4">
            <label className="field-label">Interview type</label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { value: "HR", title: "HR", copy: "Behavioral and communication heavy prompts" },
                { value: "Technical", title: "Technical", copy: "Depth on stack, systems, and project choices" },
                { value: "Both", title: "Both", copy: "A balanced mix like a real full-round interview" },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => updateSetup({ type: option.value })}
                  className={`option-card cursor-pointer ${setup.type === option.value ? "selected" : ""}`}
                >
                  <p className="mb-2 text-lg font-bold">{option.title}</p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    {option.copy}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4 grid gap-4 md:grid-cols-[1fr_0.9fr]">
            <div>
              <label className="field-label">Target job role</label>
              <input
                className="input-shell"
                placeholder="e.g. Software Engineer, Product Analyst"
                value={setup.jobRole}
                onChange={(e) => updateSetup({ jobRole: e.target.value })}
              />
            </div>

            <div>
              <label className="field-label">Difficulty level</label>
              <div className="grid grid-cols-3 gap-3">
                {["Easy", "Medium", "Hard"].map((level) => (
                  <button
                    key={level}
                    onClick={() => updateSetup({ difficulty: level })}
                    className={`option-card cursor-pointer !p-3 text-center ${setup.difficulty === level ? "selected" : ""}`}
                  >
                    <span className="font-semibold">{level}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-4">
            <label className="field-label">Resume upload</label>
            <div className="upload-zone">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-base font-semibold">Upload your resume file</p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    Upload PDF, DOCX, TXT, or MD and PrepAI will extract the content automatically.
                  </p>
                </div>
                <label className="secondary-button cursor-pointer">
                  {uploading ? "Reading..." : "Choose file"}
                  <input className="hidden" type="file" accept=".txt,.md,.pdf,.docx" onChange={handleResumeUpload} />
                </label>
              </div>

              {(setup.resumeName || uploadMessage) && (
                <div className="rounded-2xl border px-4 py-3 text-sm" style={{ borderColor: "var(--border)", background: "rgba(255,255,255,0.03)" }}>
                  <div className="mb-1 font-semibold">{setup.resumeName || "Resume file selected"}</div>
                  <div style={{ color: "var(--muted)" }}>{uploadMessage || "Add or review the resume text below before continuing."}</div>
                </div>
              )}
            </div>
          </div>

          <div className="mb-5">
            <label className="field-label">Resume text</label>
            <textarea
              className="input-shell min-h-[220px] resize-y"
              placeholder="Paste or edit the extracted resume text here. PrepAI will use this to ask project-specific and experience-specific questions."
              value={setup.resumeText}
              onChange={(e) => updateSetup({ resumeText: e.target.value.slice(0, 12000) })}
            />
            <div className="mt-3 flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between" style={{ color: "var(--muted)" }}>
              <span>Tip: include projects, impact, tools, internships, certifications, and measurable outcomes.</span>
              <span>{setup.resumeText.length}/12000</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm" style={{ color: "var(--muted)" }}>
              Browser voice playback will be enabled in the interview flow automatically.
            </div>
            <button onClick={handleNext} className="primary-button cursor-pointer">
              Next - Choose Mode
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
