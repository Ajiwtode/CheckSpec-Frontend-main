import "bootstrap/dist/css/bootstrap.min.css";
import { LightbulbFill, GraphUpArrow, ShieldFill, CheckCircleFill } from "react-bootstrap-icons";
import "./Technology.css";
import { ArrowRight} from "lucide-react";

const whyChooseUs = [
  {
    icon: <LightbulbFill size={28} className="techCardIconcolor" />,
    title: "Reduce Defect Risk",
    description: "AI assistance + standardised checklists = consistent oversight across every site.",
  },
  {
    icon: <GraphUpArrow size={28} className="techCardIconcolor" />,
    title: "Ensure NCC Compliance Automatically",
    description: "Every observation mapped to NCC/AS with traceable evidence and clear next steps.",
  },
  {
    icon: <ShieldFill size={28} className="techCardIconcolor" />,
    title: "Improve Accountability",
    description: "Share reports that assign responsibilities, due dates, and proof-of-completion photos.",
  },
];

const TechCard = ({ tech }) => {
  return (
    <div className="techCard card h-100 shadow-sm border hover-shadow transition p-4 text-center mx-2">
      <div
        className="techCardIcon rounded-3 bg-light d-flex align-items-center justify-content-center mx-auto mb-3"
      >
        {tech.icon}
      </div>

      <h5 className="fw-bold">{tech.title}</h5>
      <p className="text-muted">{tech.description}</p>
    </div>
  );
};

const Technology = () => {
  return (
    <section id="technology" className="py-5">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <div className="technology-tag d-inline-flex align-items-center gap-2 px-3 py-2  rounded-pill mb-3">
            <CheckCircleFill className="tag-text" size={18} />
            <span className="fw-semibold tag-text">WHY CHECKSPEC</span>
          </div>
          <div className="d-flex justify-content-center">
          <h2 className="fw-bold display-6 technology-heading">Reduce defects. Ensure compliance. Raise accountability on every project.</h2>
          </div>
          <p className="text-muted mx-auto" style={{ maxWidth: "760px" }}>
            CheckSpec is built for professionals who want cleaner projects, clearer documentation, and fewer surprises at handover.

          </p>

          <a href="#cta" className="btn btn-primary btn-lg mt-3 rounded-3">Request Early Access
            <ArrowRight className="ms-2" size={20} />
          </a>

        </div>

        {/* Tech Cards */}
        <div className="px-3">
        <div className="row g-3">
          {whyChooseUs.map((tech, index) => (
            <div className="col-md-4" key={index}>
              <TechCard tech={tech} />
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
