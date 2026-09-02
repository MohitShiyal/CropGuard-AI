import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      {/* Desktop Navbar */}
      <header className="navbar">

        <NavLink to="/" className="logo">
          🌱
          <span>CropGuard AI</span>
        </NavLink>

        <nav className="desktop-nav">

          <NavLink to="/">
            Home
          </NavLink>

          <NavLink to="/scan">
            Scan
          </NavLink>

          <NavLink to="/history">
            History
          </NavLink>

          <NavLink to="/risk">
            Risk
          </NavLink>

        </nav>

      </header>


      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav">

        <NavLink to="/">
          <span>🏠</span>
          <small>Home</small>
        </NavLink>

        <NavLink to="/scan">
          <span>📷</span>
          <small>Scan</small>
        </NavLink>

        <NavLink to="/history">
          <span>📋</span>
          <small>History</small>
        </NavLink>

        <NavLink to="/risk">
          <span>⚠️</span>
          <small>Risk</small>
        </NavLink>

      </nav>
    </>
  );
}