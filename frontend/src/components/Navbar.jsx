import { useState, useEffect } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleLogout = () => { logout(); navigate("/") }

  const navLinks = user
    ? [{ to: "/dashboard", label: "Dashboard" }, { to: "/setup", label: "New Interview" }]
    : [{ to: "/login", label: "Login" }]

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 100,
          height: scrolled ? "52px" : "64px",
          display: "flex",
          alignItems: "center",
          background: scrolled ? "rgba(5,5,8,0.92)" : "rgba(5,5,8,0.5)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border)",
          transition: "height 0.3s ease, background 0.3s ease",
        }}
      >
        <div style={{
          maxWidth: 1100,
          width: "100%",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: "var(--accent)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 900, color: "#fff",
            }}>P</div>
            <span style={{
              fontFamily: "Syne, sans-serif",
              fontSize: 17, fontWeight: 800,
              color: "var(--text)", letterSpacing: "-0.4px",
            }}>
              Prep<span style={{ color: "var(--accent2)" }}>AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="desktop-only" style={{ alignItems: "center", gap: 24 }}>
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setMenuOpen(false)}
                style={{
                  textDecoration: "none",
                  fontSize: 13.5,
                  fontWeight: 500,
                  color: isActive(l.to) ? "var(--accent2)" : "var(--muted)",
                  borderBottom: isActive(l.to) ? "1.5px solid var(--accent2)" : "1.5px solid transparent",
                  paddingBottom: 2,
                  transition: "color 0.18s, border-color 0.18s",
                }}
                onMouseEnter={e => { if (!isActive(l.to)) e.currentTarget.style.color = "var(--text)" }}
                onMouseLeave={e => { if (!isActive(l.to)) e.currentTarget.style.color = "var(--muted)" }}
              >
                {l.label}
              </Link>
            ))}

            <div style={{ width: 1, height: 18, background: "var(--border2)" }} />

            {user ? (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {/* Avatar — gradient, distinct from logo */}
                <div style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--accent2), var(--accent))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 700, color: "#fff",
                  border: "1.5px solid rgba(167,139,250,0.3)",
                  flexShrink: 0,
                }}>
                  {user.name?.charAt(0).toUpperCase()}
                </div>

                <button
                  onClick={handleLogout}
                  style={{
                    fontSize: 13, fontWeight: 500,
                    padding: "6px 14px", borderRadius: 8,
                    border: "1px solid var(--border2)",
                    color: "var(--muted)", background: "transparent",
                    cursor: "pointer",
                    transition: "border-color 0.18s, color 0.18s, background 0.18s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "var(--accent)"
                    e.currentTarget.style.color = "var(--accent2)"
                    e.currentTarget.style.background = "rgba(108,99,255,0.07)"
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border2)"
                    e.currentTarget.style.color = "var(--muted)"
                    e.currentTarget.style.background = "transparent"
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/register"
                style={{
                  textDecoration: "none", fontSize: 13, fontWeight: 600,
                  padding: "7px 18px", borderRadius: 8,
                  background: "var(--accent)", color: "#fff",
                  transition: "opacity 0.18s, transform 0.15s",
                  display: "inline-block",
                }}
                onMouseEnter={e => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-1px)" }}
                onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)" }}
              >
                Get Started
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="mobile-only"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none", border: "1px solid var(--border2)",
              borderRadius: 8, padding: "7px 9px",
              cursor: "pointer", display: "flex", flexDirection: "column",
              gap: 4, alignItems: "flex-end",
            }}
          >
            <span
              style={{ display: "block", height: 1.5, background: "var(--text)", borderRadius: 2, width: 16 }} />
            <span
              style={{ display: "block", height: 1.5, background: "var(--text)", borderRadius: 2, width: 11 }} />
            <span
              style={{ display: "block", height: 1.5, background: "var(--text)", borderRadius: 2, width: 8 }} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            style={{
              position: "absolute", top: "100%", left: 0, right: 0,
              background: "rgba(5,5,8,0.97)",
              borderTop: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
              padding: "12px 24px 16px",
              display: "flex", flexDirection: "column", gap: 4,
              overflow: "hidden",
            }}
          >
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setMenuOpen(false)}
                style={{
                  textDecoration: "none",
                  fontSize: 14, fontWeight: 500,
                  padding: "10px 0",
                  color: isActive(l.to) ? "var(--accent2)" : "var(--muted)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {l.label}
              </Link>
            ))}

            {user ? (
              <button
                onClick={handleLogout}
                style={{
                  marginTop: 8, padding: "10px 0",
                  background: "none", border: "none",
                  textAlign: "left", fontSize: 14,
                  color: "var(--red)", cursor: "pointer",
                }}
              >
                Logout
              </button>
            ) : (
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                style={{
                  marginTop: 8, textDecoration: "none",
                  fontSize: 14, fontWeight: 600,
                  padding: "10px 16px", borderRadius: 8,
                  background: "var(--accent)", color: "#fff",
                  textAlign: "center",
                }}
              >
                Get Started
              </Link>
            )}
          </div>
        )}
      </nav>

      {/* Spacer — prevents content from hiding under navbar */}
      <div style={{ height: "var(--navbar-h)" }} />
    </>
  )
}
