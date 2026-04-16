import { useRef } from "react"
import { Link } from "react-router-dom"
import { motion, useInView } from "framer-motion"
import { useLottie } from "lottie-react"
import interviewerAnimation from "../assets/ai-robot.json"
import Navbar from "../components/Navbar"

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

function RevealSection({ children, className = "" }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.section
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.section>
  )
}

export default function LandingPage() {
  const { View: interviewerView } = useLottie(
    {
      animationData: interviewerAnimation,
      loop: true,
      autoplay: true,
    },
    { width: "100%", height: "100%" },
  )

  const topStats = [
    { label: "Resume", value: "PDF, DOCX" },
    { label: "Modes", value: "Voice, Text" },
    { label: "Feedback", value: "Score, Notes" },
  ]

  const features = [
    { title: "Resume based", copy: "Questions match your profile." },
    { title: "Fast setup", copy: "Start in a few clicks." },
    { title: "Clear feedback", copy: "See score and action points." },
  ]

  const workflow = [
    { step: "01", title: "Upload resume", copy: "Add your latest file." },
    { step: "02", title: "Choose mode", copy: "Pick voice or text." },
    { step: "03", title: "Start practice", copy: "Answer live questions." },
    { step: "04", title: "Review report", copy: "Check score and tips." },
  ]

  return (
    <div className="app-shell">
      <Navbar />

      <div className="landing-shell">
        <RevealSection className="landing-hero">
          <div className="landing-copy">
            <motion.span variants={fadeUp} className="eyebrow">
              Interview dashboard
            </motion.span>

            <motion.div variants={fadeUp} className="landing-heading">
              <h1>Mock interviews. Clear feedback. Better prep.</h1>
              <p className="prose-muted">
                PrepAI | Learn. Practice. Stand out.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="landing-actions">
              <Link to="/register" className="primary-button no-underline">
                Get started
              </Link>
              <Link to="/login" className="secondary-button no-underline">
                Sign in
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="landing-stat-grid">
              {topStats.map((item) => (
                <div key={item.label} className="panel-muted landing-stat-card">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={fadeUp} className="panel landing-preview">
            <div className="landing-preview__top">
              <div>
                <p className="field-label">AI interviewer</p>
                <h2>Ready for practice</h2>
              </div>
              <span className="status-badge accent">Live</span>
            </div>

            <div className="landing-avatar-stage">
              <div className="landing-avatar-glow" />
              <div className="landing-avatar">{interviewerView}</div>
            </div>

            <div className="landing-preview__grid">
              <div className="info-tile">
                <span>Resume-led</span>
                <strong>Questions based on your work</strong>
              </div>
              <div className="info-tile">
                <span>Real practice</span>
                <strong>Voice or text interview flow</strong>
              </div>
              <div className="info-tile">
                <span>Clear feedback</span>
                <strong>Scores, tips, and next steps</strong>
              </div>
            </div>
          </motion.div>
        </RevealSection>

        <RevealSection className="landing-lower-grid">
          <motion.div variants={fadeUp} className="panel landing-block">
            <div className="landing-block__head">
              <span className="eyebrow">Overview</span>
              <h3>Simple and focused</h3>
            </div>

            <div className="landing-feature-grid">
              {features.map((item) => (
                <div key={item.title} className="panel-muted landing-feature-card">
                  <h4>{item.title}</h4>
                  <p className="prose-muted">{item.copy}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="panel landing-block">
            <div className="landing-block__head">
              <span className="eyebrow">Workflow</span>
              <h3>How it works</h3>
            </div>

            <div className="landing-workflow">
              {workflow.map((item) => (
                <div key={item.step} className="soft-row landing-workflow__item">
                  <span className="status-badge primary">{item.step}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p className="prose-muted">{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </RevealSection>
      </div>
    </div>
  )
}
