import "bootstrap/dist/css/bootstrap.min.css";
import {
  Facebook,
  Twitter,
  Linkedin,
  EnvelopeFill
} from "react-bootstrap-icons";
import logo from "@/assets/images/Logo.svg";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5 ">
      <div className="container">
        <div className="row g-4 mb-4">

          {/* Logo + SEO About */}
          <div className="col-md-6">
            <a className="navbar-brand d-flex align-items-center gap-3 mb-3" href="#">
              <div
                style={{
                  background: "white",
                  padding: "6px 10px",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 6px rgba(255,255,255,0.15)"
                }}
              >
                <img src={logo} alt="CheckSpec" style={{ height: 32 }} />
              </div>

              <span
                className="fw-bold"
                style={{ fontSize: "1.55rem", letterSpacing: "0.3px" }}
              >

              </span>
            </a>

            <p className="text-white-50 mb-0" style={{ maxWidth: "460px", lineHeight: "1.6" }}>
              CheckSpec is Australia’s leading AI defect reporting software,
              helping builders, site supervisors, and certifiers detect defects,
              automate NCC compliance, and generate audit-ready reports.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-3">
            <h5 className="fw-semibold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#features" className="text-white-50 text-decoration-none d-block py-1">Features</a></li>
              <li><a className="text-white-50 text-decoration-none d-block py-1">Technology</a></li>
              <li><a  className="text-white-50 text-decoration-none d-block py-1">About</a></li>
              <li><a  className="text-white-50 text-decoration-none d-block py-1">Contact</a></li>
              <li><a href="/privacy-policy" className="text-white-50 text-decoration-none d-block py-1">Privacy Policy</a></li>
              <li><a href="/terms" className="text-white-50 text-decoration-none d-block py-1">Terms of Service</a></li>
              <li><a href="/eula" className="text-white-50 text-decoration-none d-block py-1">EULA</a></li>
            </ul>
          </div>

          {/* Socials */}
          <div className="col-md-3">
            <h5 className="fw-semibold mb-3">Connect</h5>

            <div className="d-flex gap-3">
              {[Facebook, Twitter, Linkedin, EnvelopeFill].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="d-flex align-items-center justify-content-center rounded-circle bg-light bg-opacity-10"
                  style={{
                    width: "42px",
                    height: "42px",
                    transition: "0.2s",
                  }}
                >
                  <Icon className="text-white" size={18} />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-top border-light border-opacity-25 pt-4 text-center text-white-50 small">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} CheckSpec AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
