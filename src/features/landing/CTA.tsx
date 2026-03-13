import { useEffect, useRef, useState } from "react";
import { ArrowRightCircle, CheckCircle } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";
import "./cta.css"; // Custom styles & animations

const CTA = () => {
  const ref = useRef(null);
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="cta" className="py-5 cta-bg">
      <div className="container">
        <div className="row justify-content-center">
          <div
            className={`col-lg-10 cta-card p-4 p-md-5  position-relative ${isVisible ? "animate-in" : "pre-animate"
              }`}
            ref={ref}
          >
            {/* Gradient overlay */}
            {/* <div className="cta-gradient"></div> */}

            {/* Header */}
            <div
              className={`text-center mb-4 ${isVisible ? "animate-in-delay-1" : "pre-animate"
                }`}
            >
              <div className="badge-pill-custom mb-3 d-inline-flex align-items-center">
                <CheckCircle className="me-2 badge-pill-custom-text" size={18} />
                <span className="fw-semibold badge-pill-custom-text">Limited Beta Access</span>

              </div>

              <h2 className="fw-bold display-6 text-dark">
                Access the Platform
              </h2>

              <p className="text-secondary mx-auto cta-subtxt">
                Start using Australia’s leading AI construction compliance and
                defect reporting platform today.
              </p>
            </div>

            {/* Primary CTA */}
            <div
              className={`text-center mb-4 ${
                isVisible ? "animate-in-delay-2" : "pre-animate"
              }`}
            >
              <button
                className="Joinbtn btn btn-primary btn-lg d-inline-flex align-items-center gap-2"
                onClick={() => navigate("/signup")}
              >
                Access Now
                <ArrowRightCircle size={20} />
              </button>

              <p className="text-secondary small mt-3">
                Already approved for early access?{" "}
                <span
                  className="cta-link cursor-pointer"
                  onClick={() => navigate("/signup")}
                >
                  Click here to sign up
                </span>
              </p>
            </div>

            {/* Stats */}
            <div className={`row row-cols-1 row-cols-md-3 text-center pt-3 ${isVisible ? "animate-in-delay-3" : "pre-animate"}`}>
              {[
                { number: "5–10 hours", label: "saved weekly per supervisor" },
                { number: "Up to 40%", label: "reduction in rework" },
                { number: "Audit-ready", label: "documentation by default" },
              ].map((item, i) => (
                <div key={i} className="col-12 col-4 stat-item cursor-pointer py-2">
                  <div className="stat-number">{item.number}</div>
                  <div className="stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
