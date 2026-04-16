import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import { readStorageJson } from "../utils/storage"

export default function FeedbackPage() {
  const navigate = useNavigate()
  const interview = readStorageJson("prepai_interview", {})
  const questions = interview.questions || []
  const feedbacks = questions
    .map((_, index) => {
      const feedback = localStorage.getItem(`prepai_fb_${index}`)
      return feedback ? readStorageJson(`prepai_fb_${index}`, null) : null
    })
    .filter(Boolean)

  const avgScore = feedbacks.length
    ? Math.round(feedbacks.reduce((sum, feedback) => sum + (feedback.score || 0), 0) / feedbacks.length)
    : 0

  const summary = avgScore >= 8 ? "Excellent" : avgScore >= 6 ? "Good effort" : "Keep practicing"
  const summaryTone = avgScore >= 8 ? "var(--success)" : avgScore >= 6 ? "var(--accent2)" : "var(--warning)"
  const completedText = `${feedbacks.length} of ${questions.length} answered`

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page-shell page-shell--compact">
        <div className="feedback-shell">
          <div className="panel feedback-hero p-6 sm:p-8">
            <div className="feedback-hero__content">
              <div>
                <span className="eyebrow mb-4">Session Results</span>
                <h1 className="mb-3 text-3xl font-bold sm:text-4xl">Interview feedback</h1>
                <p className="prose-muted">Review your score, key signals, and the next areas to improve.</p>
              </div>

              <div className="feedback-score-card">
                <div className="feedback-score-card__value" style={{ color: summaryTone }}>
                  {avgScore}
                  <span>/10</span>
                </div>
                <strong>{summary}</strong>
                <p>{completedText}</p>
              </div>
            </div>

            <div className="feedback-stat-grid">
              {[
                ["Role", interview.jobRole || "Interview"],
                ["Mode", interview.mode || localStorage.getItem("prepai_mode") || "text"],
                ["Questions", feedbacks.length],
              ].map(([label, value]) => (
                <div key={label} className="panel-muted feedback-stat-card">
                  <span>{label}</span>
                  <strong className="capitalize">{value}</strong>
                </div>
              ))}
            </div>

            <div className="feedback-actions">
              <button onClick={() => navigate("/setup")} className="primary-button cursor-pointer">
                Practice Again
              </button>
              <button onClick={() => navigate("/dashboard")} className="secondary-button cursor-pointer">
                Go to Dashboard
              </button>
            </div>
          </div>

          <div className="feedback-section-head">
            <div>
              <p className="field-label mb-2">Detailed breakdown</p>
              <h3 className="text-2xl font-bold">Question review</h3>
            </div>
            <span className="status-badge primary">{interview.jobRole || "Interview"}</span>
          </div>

          <div className="feedback-list">
            {feedbacks.map((feedback, index) => (
              <div key={index} className="panel-soft feedback-card p-5 sm:p-6">
                <div className="feedback-card__head">
                  <div>
                    <p className="field-label mb-2">Question {index + 1}</p>
                    <p className="feedback-card__question">{feedback.question}</p>
                  </div>
                  <div className="feedback-card__score">
                    <span>Score</span>
                    <strong>{feedback.score}/10</strong>
                  </div>
                </div>

                <div className="feedback-metric-grid">
                  {[
                    ["Relevance", feedback.feedback?.relevance],
                    ["Clarity", feedback.feedback?.clarity],
                    ["Confidence", feedback.feedback?.confidence],
                  ].map(([label, value]) => (
                    <div key={label} className="panel-muted feedback-metric-card">
                      <strong className="accent-text">{value ?? "-"}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>

                {feedback.answer && (
                  <div className="feedback-note-card">
                    <p className="field-label mb-2">Your answer</p>
                    <p className="prose-muted">{feedback.answer}</p>
                  </div>
                )}

                {feedback.feedback?.tip && (
                  <div className="feedback-tip-card">
                    <p className="mb-2 text-sm font-semibold accent-text">Tip to improve</p>
                    <p className="text-sm leading-7" style={{ color: "var(--muted-soft)" }}>
                      {feedback.feedback.tip}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
