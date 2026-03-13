import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, useParams } from "react-router-dom";
import { getProductDetails } from "./service";

const ProductCompliance = () => {
  const [product_details, setProduct_details] = useState(null);
  const [ai_response, setAi_response] = useState(null);


  const { id } = useParams();
  const navigate = useNavigate();

  const fetchProductDetails = async () => {
    try {
      const { status, data } = await getProductDetails(id);
      const product = data?.data;

      if (status === 200 && product) {
        setProduct_details(product.product_details?.[0] ?? null);
        setAi_response(product.ai_response ?? null);
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
    }
  };

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const product = product_details;

  return (
    <div className="container">
            <div className='page-head border-bottom pb-3 d-flex align-items-center gap-3 flex-wrap'>
        {' '}
        <button
          className='btn btn-secondary back-btn'
          onClick={() => navigate(-1)}
        >
          {' '}
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='14'
            height='14'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            stroke-width='2'
          >
            {' '}
            <path
              stroke-linecap='round'
              stroke-linejoin='round'
              d='M10 19l-7-7m0 0l7-7m-7 7h18'
            />{' '}
          </svg>{' '}
        </button>{' '}
        <p className='page-title'>Product Overview</p>{' '}
      </div>
     
      <div className="d-flex justify-content-center">
        <div className="border-blk mb-0 mt-2 p-2" style={{
            borderRadius: '8px',
            width: "75%",
            backgroundColor: '#fff3cd',
            color: '#856404',
            fontSize: '13px',
            lineHeight: '1.4',
            maxWidth: '100%',
            wordWrap: 'break-word',
            // NOTE: inline styles can't handle media queries
            // Mobile width (100%) would need JS if required
          }}>
          <div className="align-items-start d-flex justify-content-between" data-hide-in-pdf="true">
            <h6 className="mb-0">
              ⓘ This content is AI-Generated and intended to support your work. Please review and confirm the information before finalizing.
            </h6>
          </div>
        </div>
      </div>


      {/* 🧱 Product Overview */}
      {product && (
        <div className="card shadow-sm mb-4 border-0 rounded-4">
          <div className="card-body p-4">
            {/* <h3 className="fw-bold mb-3">🧱 Product Overview</h3> */}
            <div className="row align-items-center">
              <div className="col-md-4 text-center">
                <img
                  src={product.image_link ?? ai_response?.product_image ?? ""}
                  alt={product.title ?? "Product Image"}
                  className="img-fluid rounded"
                  style={{
                    maxHeight: "220px",
                    objectFit: "contain",
                    borderRadius: "10px",
                    border: "1px solid #ddd",
                  }}
                />
              </div>
              <div className="col-md-8">
                <h5 className="fw-semibold mb-2">
                  {product.title ?? ai_response?.product_name ?? "No Title"}
                </h5>
                <p className="text-muted">{product.snippet ?? ""}</p>
                {ai_response?.manufacturer && (
                  <p>
                    <strong>Manufacturer:</strong> {ai_response.manufacturer}
                    <br />
                    <strong>Product Type:</strong> {ai_response.product_type}
                  </p>
                )}
                {product.link && (
                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm rounded-pill"
                  >
                    🔗 View Product Guide
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {ai_response && (
        <>
          {/* 🌿 Performance & Environmental Certifications */}
          {ai_response.performance_and_risks && (
            <div className="card shadow-sm mb-4 border-0 rounded-4">
              <div className="card-header bg-secondary bg-opacity-75 text-white fw-bold fs-5 rounded-top-4">
                ⚙️ Performance & Environmental Details
              </div>
              <div className="card-body p-4">
                <p>
                  <strong>Warranty:</strong>{" "}
                  {ai_response.performance_and_risks.warranty ?? "N/A"}
                </p>
                <h6>Key Properties:</h6>
                <ul>
                  {(ai_response.performance_and_risks.properties ?? []).map(
                    (prop, i) => (
                      <li key={i}>{prop}</li>
                    )
                  )}
                </ul>

                <h6>Limitations:</h6>
                <ul>
                  {(ai_response.performance_and_risks.limitations ?? []).map(
                    (lim, i) => (
                      <li key={i}>{lim}</li>
                    )
                  )}
                </ul>

                {ai_response.performance_and_risks.environmental_certifications
                  ?.length > 0 && (
                  <>
                    <h6>🌱 Environmental Certifications:</h6>
                    <div className="d-flex flex-wrap gap-2">
                      {ai_response.performance_and_risks.environmental_certifications.map(
                        (cert, i) => (
                          <span key={i} className="badge bg-success">
                            {cert}
                          </span>
                        )
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* 🧾 Cross Verification */}
          <div className="card shadow-sm mb-4 border-0 rounded-4">
            <div className="card-header bg-info bg-opacity-75 text-white fw-bold fs-5 rounded-top-4">
              🧾 Cross Verification
            </div>
            <div className="card-body p-4">
              <h5>📜 CodeMark Certification</h5>
              <p className="mb-3">
                <strong>Status:</strong>{" "}
                {ai_response.cross_verification?.codemark?.status ?? "N/A"}
                <br />
                <strong>Requirement:</strong>{" "}
                {ai_response.cross_verification?.codemark?.requirement ?? "N/A"}
                <br />
                <strong>Scope:</strong>{" "}
                {ai_response.cross_verification?.codemark?.scope ?? "N/A"}
                <br />
                <strong>Issuing Body:</strong>{" "}
                {ai_response.cross_verification?.codemark?.issuing_body ??
                  "N/A"}
              </p>

              <hr />
              <h5>🏛️ JAS-ANZ Certification</h5>
              <p className="mb-3">
                <strong>ISO Certifications:</strong>{" "}
                {(
                  ai_response.cross_verification?.jas_anz?.iso_certifications ??
                  []
                ).join(", ") || "N/A"}
                <br />
                <strong>Status:</strong>{" "}
                {ai_response.cross_verification?.jas_anz?.eligibility_status ??
                  "N/A"}
                <br />
                {ai_response.cross_verification?.jas_anz?.reference_url && (
                  <a
                    href={ai_response.cross_verification.jas_anz.reference_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none"
                  >
                    🔗 View JAS-ANZ Reference
                  </a>
                )}
              </p>

              <hr />
              <h5>🇦🇺 Standards Australia</h5>
              <div className="table-responsive">
                <table className="table table-bordered table-striped text-center align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Standard</th>
                      <th>Status</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(ai_response.as_nzs_standards ?? []).map((std, i) => (
                      <tr key={i}>
                        <td className="fw-semibold">{std.standard}</td>
                        <td>
                          {std.status === "Compliant" ? (
                            <span className="badge bg-success">
                              {std.status}
                            </span>
                          ) : (
                            <span className="badge bg-secondary">
                              {std.status}
                            </span>
                          )}
                        </td>
                        <td>{std.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 🏗 NCC Compliance */}
          {ai_response.ncc_compliance && (
            <div className="card shadow-sm mb-4 border-0 rounded-4">
              <div className="card-header bg-primary bg-opacity-75 text-white fw-bold fs-5 rounded-top-4">
                🏗 NCC Compliance Summary
              </div>
              <div className="card-body p-4">
                <p>{ai_response.ncc_compliance.summary}</p>
                <div className="table-responsive">
                  <table className="table table-bordered text-center align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Volume</th>
                        <th>Clause</th>
                        <th>Description</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(ai_response.ncc_compliance.sections ?? []).map(
                        (sec, i) => (
                          <tr key={i}>
                            <td>{sec.volume}</td>
                            <td>{sec.clause}</td>
                            <td>{sec.details}</td>
                            <td>
                              <span
                                className={`badge ${
                                  sec.compliance_status === "Compliant"
                                    ? "bg-success"
                                    : "bg-danger"
                                }`}
                              >
                                {sec.compliance_status}
                              </span>
                            </td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 🔧 Installation Guidelines */}
          {ai_response?.installation_guidelines && (
            <div className="card shadow-sm mb-4 border-0 rounded-4">
              <div className="card-header bg-warning bg-opacity-75 fw-bold fs-5 rounded-top-4">
                🔧 Installation & Use
              </div>
              <div className="card-body p-4">
                <p>{ai_response?.installation_guidelines?.summary}</p>
                <ul>
                  {(ai_response?.installation_guidelines?.from_pds ?? []).map(
                    (item, i) => (
                      <li key={i}>{item}</li>
                    )
                  )}
                </ul>
                <div className="d-flex flex-wrap gap-2 mt-3">
                  {Boolean(
                    ai_response?.installation_guidelines?.resources
                      ?.guide_link &&
                      ai_response.installation_guidelines.resources
                        .guide_link !== "Not Found"
                  ) && (
                    <a
                      href={
                        ai_response.installation_guidelines.resources.guide_link
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-primary btn-sm rounded-pill"
                    >
                      📘 View Installation Guide
                    </a>
                  )}

                  {Boolean(
                    ai_response?.installation_guidelines?.resources
                      ?.video_link &&
                      ai_response.installation_guidelines.resources
                        .video_link !== "Not Found"
                  ) && (
                    <a
                      href={
                        ai_response.installation_guidelines.resources.video_link
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-danger btn-sm rounded-pill"
                    >
                      🎥 Watch Installation Video
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 🧩 Compliance Verdict */}
          {ai_response.summary_and_verdict && (
            <div className="card shadow-sm mb-5 border-0 rounded-4">
              <div className="card-header bg-success bg-opacity-75 text-white fw-bold fs-5 rounded-top-4">
                🧩 Compliance Verdict
              </div>
              <div className="card-body p-4">
                <p>
                  <strong>Overall Compliance:</strong>{" "}
                  <span className="badge bg-success">
                    {ai_response.summary_and_verdict.overall_compliance}
                  </span>
                </p>
                <div className="row">
                  <div className="col-md-6">
                    <h6>✅ Strengths</h6>
                    <ul>
                      {(ai_response.summary_and_verdict.strengths ?? []).map(
                        (s, i) => (
                          <li key={i}>{s}</li>
                        )
                      )}
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h6>⚠️ Weaknesses</h6>
                    <ul>
                      {(ai_response.summary_and_verdict.weaknesses ?? []).map(
                        (w, i) => (
                          <li key={i}>{w}</li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
                <div className="mt-3">
                  <h5>
                    Final Verdict:{" "}
                    <span className="badge bg-success fs-6">
                      {ai_response.summary_and_verdict.final_verdict}
                    </span>
                  </h5>
                  <p className="mt-2 text-muted fst-italic">
                    {ai_response.summary_and_verdict.verdict_explanation}
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductCompliance;
