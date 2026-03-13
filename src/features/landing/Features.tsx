import "bootstrap/dist/css/bootstrap.min.css";
import {
  CheckCircleFill,
  ShieldFill,
  BoxArrowRight,
  Search,
} from "react-bootstrap-icons";
import "./Features.css";
import aiScanningImage from "../../assets/images/ai-scanning.jpg";
import complianceImage from "../../assets/images/compliance-check.jpg";
import installationImage from "../../assets/images/installation-verify.jpg";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: <Search size={30} className="defferentiator-icon" />,
    tag : "DIFFERENTIATOR",
    tagicon: <Search size={24} className="defferentiator-icon" />,
    title: "AI Defect Detection",
    description: `Most tools just record defects.
CheckSpec finds them.
Detects issues directly from photos
Auto- classifies severity
Maps findings to NCC / AS clauses
Suggests remediation steps
This is where CheckSpec outperforms Procore, iAuditor, and HammerTech.
`,
    image: aiScanningImage,
    linkText: "See how it works",
  },
  {
    icon: <ShieldFill size={30} className="defferentiator-icon" />,
    tag : "Compliance",
    tagicon: <ShieldFill size={24} className="defferentiator-icon" />,
    title: "Live Compliance Guidance",
    description: `Real-time compliance checking as you inspect:
NCC alignment
Australian Standards references
Evidence logging
Documentation auto- built for audits
Stay compliant as you build—not after the fact.`,
    image: complianceImage,
    linkText: "View compliance flow",
  },
  {
    icon: <CheckCircleFill size={30} className="defferentiator-icon" />,
    tag : "Verification",
      tagicon: <CheckCircleFill size={24} className="defferentiator-icon" />,
    title: "Product & Installation Verification",
    description: `Verify that roofing, waterproofing, framing, cladding, fixings, electrical, and plumbing installations meet standards.
Evidence- backed checks that keep subs accountable and reduce call - backs.`,
    image: installationImage,
    linkText: "Verify with confidence",
  },
];

const FeatureCard = ({ feature, index }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`row align-items-center gy-4 fade-section ${
        visible ? "fade-in" : ""
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* IMAGE */}
      {/* IMAGE */}
<div className={`col-md-6 ${isEven ? "" : "order-md-2"}`}>
  <div className="position-relative">

    <div className="rounded-4 overflow-hidden position-relative feature-image-wrapper">
      <img
        src={feature.image}
        alt={feature.title}
        className="feature-image"
      />

      {/* Gradient overlay */}
      <div className="feature-overlay"></div>
    </div>

    {/* Floating tag on image */}
    <div className="feature-tag-on-image position-absolute bg-white rounded-4 shadow-lg p-4 d-flex align-items-center gap-3 border">
      {/* Optional icon support */}
      <span>{feature.tagicon}</span>  
      <span className="fw-semibold">{feature.tag}</span>
    </div>

  </div>
</div>

      

      {/* TEXT CONTENT */}
      <div className={`col-md-6 ${isEven ? "order-md-2" : ""}`}>
        <div
          className="defferentiator-tag d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
        >
          <div
            className="feature-icon d-flex align-items-center justify-content-center rounded-circle"
          >
            {feature.icon}
          </div>

          <span>{feature.tag}</span>
        </div>

        <h3 className="fw-bold text-uppercase text-dark mb-3">
          {feature.title}
        </h3>

        <p className="text-muted fs-5 mb-4">{feature.description}</p>

        <a
          href="#"
          className="feature-linkText fw-semibold d-inline-flex align-items-center"
        >
          {feature.linkText}
          <BoxArrowRight className="ms-2" size={20} />
        </a>
      </div>
    </div>
  );
};

const Features = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  // simple fade-in for header
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" className="py-5 bg-light">
      <div className="container">
        {/* HEADER */}
        <div
          ref={ref}
          className={`text-center mb-5 fade-section ${
            visible ? "fade-in" : ""
          }`}
        >
          <div className="feature-tag d-inline-flex align-items-center gap-2 px-3 py-2  bg-opacity-10 rounded-pill mb-3">
            <CheckCircleFill size={18} className="tag-text" />
            <span className="fw-semibold tag-text small">FEATURES</span>
          </div>

          <h2 className="fw-bold display-6 text-dark mb-3">
            Features That Solve Real Site Problems
          </h2>

          <p className="text-muted mx-auto" style={{ maxWidth: "760px" }}>
            CheckSpec is the only Australian inspection tool combining AI defect
            detection, NCC compliance guidance, and instant audit-ready
            reporting.
          </p>
        </div>

        {/* FEATURE LIST */}
        <div className="d-flex flex-column gap-5">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
