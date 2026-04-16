import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import ProtectedRoute from "./components/ProtectedRoute"
import LandingPage   from "./pages/LandingPage"
import LoginPage     from "./pages/LoginPage"
import RegisterPage  from "./pages/RegisterPage"
import SetupPage     from "./pages/SetupPage"
import ModePage      from "./pages/ModePage"
import InterviewPage from "./pages/InterviewPage"
import FeedbackPage  from "./pages/FeedbackPage"
import DashboardPage from "./pages/DashboardPage"

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"          element={<LandingPage />} />
          <Route path="/login"     element={<LoginPage />} />
          <Route path="/register"  element={<RegisterPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/setup"     element={<ProtectedRoute><SetupPage /></ProtectedRoute>} />
          <Route path="/mode"      element={<ProtectedRoute><ModePage /></ProtectedRoute>} />
          <Route path="/interview" element={<ProtectedRoute><InterviewPage /></ProtectedRoute>} />
          <Route path="/feedback"  element={<ProtectedRoute><FeedbackPage /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App