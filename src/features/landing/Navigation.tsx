import "bootstrap/dist/css/bootstrap.min.css";
import logo from "@/assets/images/Logo.svg";

const Navigation = () => {
  return (
    <nav className="navbar navbar-expand-md navbar-light bg-white fixed-top shadow-sm py-2">
      <div className="container">
        {/* Logo + Title */}
        <a className="navbar-brand d-flex align-items-center gap-3" href="/">
          <img src={logo} alt="CheckSpec" style={{ height: 36 }} />
          <span className="fw-bold" style={{ fontSize: "1.5rem", letterSpacing: "0.2px" }}>
            
          </span>
        </a>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-md-center gap-md-4">
            <li className="nav-item">
              <a className="nav-link" href="/#features">Features</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/#technology">Why CheckSpec</a>
            </li>
            <li className="nav-item">
              <a className="btn btn-primary px-3 rounded-3" href="/#cta">
                Request Early Access
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
