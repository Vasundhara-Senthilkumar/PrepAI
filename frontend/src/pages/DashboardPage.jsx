import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getUserInterviews } from "../services/api"
import { useAuth } from "../context/AuthContext"
import Navbar from "../components/Navbar"

function DashboardSkeleton() {
  return (
    <div className="space-y-4">
      {[0, 1, 2].map((item) => (
        <div key={item} className="panel-soft p-5">
          <div className="skeleton mb-3 h-4 w-28 rounded-full" />
          <div className="skeleton mb-2 h-5 w-full rounded-lg" />
          <div className="skeleton h-4 w-32 rounded-lg" />
        </div>
      ))}
    </div>
  )
}

export default function DashboardPage() {
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    getUserInterviews()
      .then(({ data }) => setInterviews(data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const avgScore = interviews.length
    ? (interviews.reduce((sum, interview) => sum + (interview.totalScore || 0), 0) / interviews.length).toFixed(1)
    : "0.0"

  const completedCount = interviews.filter((interview) => interview.completed).length

  const badgeTone = (type) => {
    if (type === "HR") return "warning"
    if (type === "Technical") return "accent"
    return "primary"
  }

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page-shell page-shell--compact">
        <div className="mb-5 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="panel glow-card p-6 sm:p-7">
            <span className="eyebrow mb-4">Dashboard Overview</span>
            <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
              Welcome back, {user?.name?.split(" ")[0] || "Candidate"}.
            </h1>
            <p className="prose-muted max-w-2xl mb-5">
              Track interview performance, revisit resume-based practice sessions, and launch a new mock interview
              with question playback whenever you are ready.
            </p>
            <div className="summary-grid">
              {[
                { label: "Sessions", value: interviews.length },
                { label: "Average score", value: avgScore },
                { label: "Completed", value: completedCount },
              ].map((stat) => (
                <div key={stat.label} className="panel-muted p-4">
                  <p className="mb-1 text-sm" style={{ color: "var(--muted)" }}>
                    {stat.label}
                  </p>
                  <div className="text-xl font-semibold">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel p-6 sm:p-7">
            <p className="field-label">Next move</p>
            <h2 className="mb-3 text-2xl font-bold">Start a fresh round</h2>
            <p className="prose-muted mb-5">
              Upload your latest resume, pick the mode, and let the app ask focused questions about your real work.
            </p>
            <button onClick={() => navigate("/setup")} className="primary-button w-full cursor-pointer">
              + New Interview
            </button>
            <div className="panel-muted mt-4 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold">AI interviewer</p>
                <span className="status-badge accent">Ready</span>
              </div>
              <div className="flex items-center gap-4">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                  style={{ background: "linear-gradient(135deg, rgba(108, 99, 255, 0.28), rgba(0, 212, 255, 0.22))" }}
                >
                  <div
                    className="h-9 w-9 rounded-full"
                    style={{ background: "linear-gradient(180deg, #ffd9c7 0%, #d9a48f 100%)" }}
                  />
                </div>
                <p className="text-sm leading-6" style={{ color: "var(--muted-soft)" }}>
                  Resume-aware interviewer ready to ask project, impact, and stack-based questions.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="field-label mb-2">Recent sessions</p>
            <h2 className="text-2xl font-bold">Your latest mock interviews</h2>
          </div>
          <span className="status-badge accent">{completedCount} completed</span>
        </div>

        {loading ? (
          <DashboardSkeleton />
        ) : interviews.length === 0 ? (
          <div className="panel p-10 text-center">
            <div
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl text-3xl"
              style={{ background: "rgba(0, 212, 255, 0.12)" }}
            >
              M
            </div>
            <h3 className="mb-2 text-2xl font-bold">No sessions yet</h3>
            <p className="prose-muted mx-auto mb-6 max-w-xl">
              Your interview history will show up here once you start practicing with your uploaded or pasted resume.
            </p>
            <button onClick={() => navigate("/setup")} className="primary-button cursor-pointer">
              Start Interview
            </button>
          </div>
        ) : (
          <div className="soft-list">
            {interviews.map((interview) => (
              <div key={interview._id} className="panel-soft p-4 sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className={`status-badge ${badgeTone(interview.type)}`}>{interview.type}</span>
                      <span className="status-badge primary">{interview.mode} mode</span>
                      <span className="status-badge success">{interview.difficulty}</span>
                    </div>
                    <h3 className="mb-1 text-lg font-bold">{interview.jobRole || "Interview session"}</h3>
                    <p className="text-sm" style={{ color: "var(--muted)" }}>
                      {new Date(interview.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                      {interview.resumeName ? ` • ${interview.resumeName}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 lg:min-w-[11rem] lg:block lg:text-right">
                    <div className="session-score text-2xl">
                      <span>{interview.totalScore || 0}</span>
                      <span className="text-base font-medium" style={{ color: "var(--muted)" }}>
                        /10
                      </span>
                    </div>
                    <span className={`status-badge ${interview.completed ? "success" : "warning"}`}>
                      {interview.completed ? "Completed" : "In progress"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
