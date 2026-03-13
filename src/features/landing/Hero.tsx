import { ArrowRight, Play, Sparkles } from "lucide-react";
import heroImage from "../../assets/images/hero-construction.webp";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="position-relative min-vh-100 d-flex align-items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="position-absolute top-0 start-0 w-100 h-100">
        <img
          src={heroImage}
          alt="Construction site with workers and modern building framework"
          className="w-100 h-100 object-fit-cover"
          style={{ transform: 'scale(1.05)' }}
        />
        {/* <div className="position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-75" /> */}
        <div className="position-absolute top-0 start-0 w-100 h-100 gradient-Overlay" />

      </div>

      {/* Content */}
      <Container className="hero-content position-relative" >
        <Row>
          <Col lg={8} xl={7}>
            {/* Badge */}
            <div className="ai-badge d-inline-flex align-items-center gap-3  rounded-pill px-4 py-2 mb-4">
              <span className="ai-dot"></span>
              <span className="small fw-normal text-white">
                AI-Powered Construction Software
              </span>
            </div>

            {/* Heading */}
            <h1 className="heading display-3 fw-bold text-white mb-4">
              AI Defect Reporting & NCC Compliance Software for{" "}
              <span className="headingspan display-3 fw-bold">Australian Builders</span>
            </h1>

            {/* Subheading */}
            <p className="fs-5 text-white-50 mb-5">
              At CheckSpec, we believe compliance shouldn’t slow construction down.
            Where other tools only log defects, CheckSpec identifies them — real AI → real compliance → real time saved.
            Take a photo on site → CheckSpec instantly detects defects, links issues to NCC clauses, and generates a clean, audit-ready inspection report.
            Built for Australian builders, site supervisors, certifiers, and construction companies who want fewer defects, fewer reworks, and faster handovers.
            </p>

            {/* CTA Buttons */}
            <div className="d-flex flex-column flex-sm-row gap-3 mb-5">
              <a href="#cta" className="text-decoration-none">
              <Button  size="lg" className="hero-btn-primary d-flex align-items-center">
                Request Early Access
                <ArrowRight className="ms-2" size={20} />
              </Button>
              </a>
              <a href="#" className="text-decoration-none">
              <Button variant="outline-light" size="lg" className="d-flex align-items-center">
                <Play className="me-2" size={20} />
                Watch 60s Overview
              </Button>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-5 pt-4 border-top border-light border-opacity-25">
              <p className="small text-uppercase text-white-50 fw-medium mb-3">
                Trusted by Australian builders & contractors
              </p>
              <div className="d-flex flex-wrap align-items-center gap-4">
                {["ProBuild", "Lendlease", "Multiplex", "Hansen"].map((name) => (
                  <span key={name} className="fw-bold fs-5 text-white-50">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Scroll Indicator */}
      <div className="position-absolute bottom-0 start-50 translate-middle-x mb-2 d-flex flex-column align-items-center gap-2 text-white-50">
        <span className="small fw-semibold text-uppercase">Scroll</span>
        <div className="border border-light rounded-pill d-flex justify-content-center ScrollIndicator" >
          <div className="bg-light rounded-pill  ScrollIndicatordot" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
