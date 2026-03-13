import { useEffect, useRef, useState } from "react";
import { FileText, ShieldCheck, Clock, Diagram3 } from "react-bootstrap-icons";
import "./benefits.css";

const benefits = [
  {
    icon: FileText,
    title: "Instant AI Site Reports",
    description:
      "Snap a photo on site.CheckSpec identifies defects, classifies severity, maps them to NCC/ AS requirements, and produces a client - ready PDF in minutes.",
  },
  {
    icon: ShieldCheck,
    title: "NCC Compliance Built In",
    description:
      `Every issue automatically linked to the relevant NCC clause or Australian Standard.
Reduce non- compliance risk
Simplify audits
Maintain traceable photographic evidence
Perfect for supervisors, QA teams, and certifiers.
`

    ,
  },
  {
    icon: Clock,
    title: "Save 5–10 Hours Every Week",
    description:

      `
    Eliminate manual admin:
No sorting photos
No chasing NCC clauses
No formatting PDFs
No endless paperwork
Your team gets 5–10 hours per week back for real site work.
      `,
  },
  {
    icon: Diagram3,
    title: "Fewer Reworks. Faster Handover.",
    description:
      `Catch issues early, standardize inspections, and keep subcontractors accountable with clear documentation and automated remediation steps.
Rework on flagged items drops by up to 40%.`,
  },
];

const BenefitCard = ({ benefit, index }) => {
  const ref = useRef(null);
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
    <div
      ref={ref}
      className={`benefit-card  shadow-sm bg-white ${isVisible ? "animate-in" : "pre-animate"
        }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="benefit-icon-wrapper mb-4">
        <benefit.icon size={28} className="benefit-icon" />
      </div>

      <h3 className="fw-bold h5 mb-3 benefit-title">{benefit.title}</h3>
      <p className="text-secondary benefit-description">{benefit.description}</p>
    </div>
  );
};

const Benefits = () => {
  const ref = useRef(null);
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
    <section id="benefits" className="py-5 bg-light">
      <div className="container">
        <div
          className={`text-center mb-5 ${isVisible ? "animate-in" : "pre-animate"}`}
          ref={ref}
        >
          <h2 className="fw-bold display-6 mb-3">Practical outcomes that move projects forward</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: 720 }}>
            CheckSpec eliminates admin, reduces rework, and helps your team deliver cleaner, compliant builds—without changing the way you work on site.
          </p>
        </div>

        <div className="row g-4">
          {benefits.map((benefit, index) => (
            <div className="col-md-6 d-flex" key={index}>
              <BenefitCard benefit={benefit} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
