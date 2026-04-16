import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { submitAnswer } from "../services/api"
import useSpeechRecognition from "../hooks/useSpeechRecognition"
import useSpeechSynthesis from "../hooks/useSpeechSynthesis"
import Navbar from "../components/Navbar"
import { readStorageJson } from "../utils/storage"

export default function InterviewPage() {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState("")
  const [loading, setLoading] = useState(false)
  const [autoRead, setAutoRead] = useState(true)
  const navigate = useNavigate()
  const interview = readStorageJson("prepai_interview", {})
  const mode = interview.mode || localStorage.getItem("prepai_mode") || "text"
  const questions = interview.questions || []
  const currentQuestion = questions[index]?.question || ""
  const { transcript, listening, start, stop, reset } = useSpeechRecognition()
  const { supported, speaking, speak, stop: stopSpeaking } = useSpeechSynthesis()
  const answer = mode === "voice" ? transcript : typed
  const pct = questions.length ? Math.round(((index + 1) / questions.length) * 100) : 0

  useEffect(() => {
    if (autoRead && supported && currentQuestion) {
      speak(currentQuestion)
    }
  }, [autoRead, currentQuestion, index, speak, supported])

  const moveNext = () => {
    stopSpeaking()
    stop()
    if (index + 1 >= questions.length) {
      navigate("/feedback")
      return
    }

    setIndex(index + 1)
    setTyped("")
    reset()
  }

  const handleSubmit = async () => {
    if (!answer.trim()) return alert("Please provide an answer!")
    setLoading(true)

    try {
      const { data } = await submitAnswer({
        interviewId: interview._id,
        questionIndex: index,
        answer,
      })

      localStorage.setItem(
        `prepai_fb_${index}`,
        JSON.stringify({ ...data, question: currentQuestion, answer })
      )

      moveNext()
    } catch {
      alert("Failed to submit answer")
    }

    setLoading(false)
  }

  const handleSkip = () => {
    moveNext()
  }

  if (!questions.length) {
    return (
      <div className="app-shell">
        <Navbar />
        <div className="auth-shell">
          <div className="panel p-8 text-center">
            <h2 className="mb-3 text-2xl font-bold">No interview found</h2>
            <p className="prose-muted mb-5">Start a new setup flow and generate questions from your resume first.</p>
            <a href="/setup" className="primary-button no-underline">
              Start one here
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page-shell">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <span className="status-badge primary">{interview.type}</span>
            <span className="status-badge accent">{mode} mode</span>
            <span className="status-badge success">{interview.difficulty}</span>
          </div>
          <span className="text-sm" style={{ color: "var(--muted)" }}>
            Question {index + 1} of {questions.length}
          </span>
        </div>

        <div className="mb-6 h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
          <div
            className="h-full rounded-full"
            style={{
              width: `${pct}%`,
              background: "linear-gradient(90deg, var(--primary), var(--accent))",
            }}
          />
        </div>

        <div className="interview-layout mb-4">
          <div className="panel interview-ai-card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="field-label mb-1">AI interviewer</p>
                <h2 className="text-2xl font-bold">PrepAI interviewer</h2>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  {interview.jobRole || "Interview session"}
                </p>
              </div>
              <span className="status-badge accent">{speaking ? "Speaking" : "Ready"}</span>
            </div>

            <div className="question-avatar-stage mb-5">
              <div className="interviewer-orb" style={{ top: "12%", left: "10%", width: "7rem", height: "7rem", background: "rgba(0, 212, 255, 0.15)" }} />
              <div className="interviewer-orb" style={{ top: "12%", right: "10%", width: "8rem", height: "8rem", background: "rgba(108, 99, 255, 0.16)" }} />
              <div className="interviewer-figure">
                <div className="interviewer-figure__ring" />
                <div className="interviewer-figure__head">
                  <div className="interviewer-figure__headset" />
                </div>
                <div className="interviewer-figure__body" />
                <div className="interviewer-figure__badge">AI</div>
              </div>
            </div>

            <div className="interviewer-meta-grid">
              <div className="info-tile">
                <span>Mode</span>
                <strong className="capitalize">{mode}</strong>
              </div>
              <div className="info-tile">
                <span>Support</span>
                <strong>{supported ? "Voice ready" : "Text only"}</strong>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className={`status-badge ${supported ? "success" : "warning"}`}>
                {supported ? "Mic available" : "Voice not supported"}
              </span>
              <span className="status-badge primary">Resume-based interview</span>
            </div>
          </div>

          <div className="panel p-5 sm:p-6">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="max-w-2xl">
                <p className="field-label mb-2">Current question</p>
                <p className="text-xl leading-8 sm:text-2xl">{currentQuestion}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button onClick={() => speak(currentQuestion)} className="ghost-button cursor-pointer">
                  {speaking ? "Reading..." : "Replay question"}
                </button>
                <button
                  onClick={() => {
                    setAutoRead((value) => !value)
                    if (autoRead) stopSpeaking()
                  }}
                  className="ghost-button cursor-pointer"
                >
                  Auto-read {autoRead ? "on" : "off"}
                </button>
              </div>
            </div>

            <div className="panel-soft p-5">
              {mode === "voice" ? (
                <>
                  <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold">{listening ? "Listening now" : "Tap to answer by voice"}</p>
                      <p className="text-sm" style={{ color: "var(--muted)" }}>
                        Speak clearly after the question finishes playing.
                      </p>
                    </div>
                    <button
                      onClick={listening ? stop : start}
                      className="primary-button cursor-pointer sm:w-auto"
                      style={{
                        background: listening
                          ? "linear-gradient(135deg, #ff7b94, #ff9cb0)"
                          : "linear-gradient(135deg, var(--primary), #837dff)",
                      }}
                    >
                      {listening ? "Stop mic" : "Start mic"}
                    </button>
                  </div>

                  <div className="input-shell min-h-[220px] leading-7">
                    {transcript || <span style={{ color: "var(--muted)" }}>Your spoken answer will appear here...</span>}
                  </div>
                </>
              ) : (
                <>
                  <label className="field-label">Type your answer</label>
                  <textarea
                    className="input-shell min-h-[260px] resize-y"
                    placeholder="Write your answer here..."
                    value={typed}
                    onChange={(e) => setTyped(e.target.value)}
                  />
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row">
          <button
            onClick={handleSubmit}
            disabled={loading || !answer.trim()}
            className="primary-button w-full cursor-pointer disabled:opacity-50"
          >
            {loading ? "Analyzing your answer..." : "Get AI Feedback ->"}
          </button>
          <button onClick={handleSkip} className="secondary-button w-full cursor-pointer sm:w-auto">
            Skip
          </button>
        </div>
      </div>
    </div>
  )
}
