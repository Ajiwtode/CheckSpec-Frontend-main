import { useEffect, useRef, useState } from "react";
import ai from "../../../assets/images/ai-icon.svg";
import { getDefectWizardById, reEvaluateDefect } from "../services";
import { useNavigate, useParams } from "react-router-dom";
import { timeAgo } from "../../../utils/dateFormats";
import { ImagePreviewModal } from "../../../components/ImagePreviewModal";
import ReEvaluation from "./ReEvaluation";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

import { generatedefectPDF } from "../services";
import { useLoader } from "../../../utils/loader/loaderContext";
import { showToast } from "../../../utils/toastr/ToastNotification";

import { validateToken } from "@/features/auth/services/authApi";
import ShareModal from "@/components/ShareModal";
import { Radius } from "lucide-react";
export const AnalyzeReport = () => {
  const navigate = useNavigate()
  const { showLoader, hideLoader } = useLoader();


  const [report, setReport] = useState<any>({});
  const [defect, setDefect] = useState<any>({});
  const [userComment, setUserComment] = useState<any>({});
  const [nccDetails, setNccDetails] = useState<any>({});
  const [showModal, setShowModal] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const { id, token } = useParams();
  // console.log("Token====>", token);

  const reportRef = useRef(null);

  const fetchReport = async (object_id) => {
    try {
      const res = await getDefectWizardById(id || object_id);
      setReport(res.data.report.report_data);
      setDefect(res.data);
      setUserComment(res.data);
      setNccDetails(res.data.report.ncc_enrichment || {});
    } catch (error) {
      console.error("Error fetching defect wizards:", error);
    }
  };

  useEffect(() => {
    if (id) {
      fetchReport(null);
    } else {
      console.log("No ID found in params.");
      validateUrl()
    }
  }, []);

  useEffect(() => {
      const timer = setTimeout(() => setShowDisclaimer(false), 10000);
      return () => clearTimeout(timer);
  }, []);


  const validateUrl = async () => {
    console.log("Validating token:", token);
    try {
      const res = await validateToken(token)
      const object_id = res.data.data.object_id;
      fetchReport(object_id);
      console.log("Token validation response:", res);
    }
    catch (error) {
      console.error("Error validating token:", error);
    }
  }

  const openImagePreview = (index) => {
    setSelectedIndex(index);
    setShowModal(true);
  };

  const imageUrl =
    userComment?.uploaded_file_url?.replace(
      "https://sdeiaiml.com/",
      "https://sdeiaiml.com:9119/"
    ) || "";
  console.log("action resqured======>", typeof report?.["Action Required"])

  const handleAnalyze = async (value: string) => {

    const payload = {
      reevaluate_comment: value
    }
    const result = await reEvaluateDefect(id, payload)
    console.log("Analyzed:", result);
    // Check if API response is successful (status 200)
    if (result.status === 200) {
      showToast("success", "Re-evaluation completed successfully!");
    }
    fetchReport(null)
    setOpen(false);
  };

const downloadReportAsPDF = async () => {
  try {
    showLoader({
      variant: "progress",
      message: "Generating defect report...",
    });

    const html = reportRef.current?.innerHTML;
    if (!html) {
      showToast("error", "Report content is not available");
      return;
    }

    const formData = new FormData();
    formData.append("html", html);
    formData.append("defectId", id);

    if (imageUrl) {
      try {
        const imageResponse = await fetch(imageUrl);
        const imageBlob = await imageResponse.blob();
        const file = new File([imageBlob], "defect_image.jpg", {
          type: imageBlob.type || "image/jpeg",
        });
        formData.append("image", file);
      } catch (imageError) {
        console.warn("Failed to fetch image:", imageError);
      }
    }

    // 🔥 PDF blob response
    const response = await generatedefectPDF(formData);

    // ✅ CREATE PDF URL FROM BLOB
    const blob = new Blob([response.data], {
      type: "application/pdf",
    });

    const pdfUrl = URL.createObjectURL(blob);

    hideLoader();
    window.open(pdfUrl, "_blank");

    // Optional cleanup
    setTimeout(() => URL.revokeObjectURL(pdfUrl), 10000);

  } catch (error: any) {
    console.error("❌ PDF generation failed:", error);

    showToast(
      "error",
      error?.message || "Failed to generate defect report"
    );
  } finally {
    hideLoader();
  }
};


  return (
    <div className="analyze-report-page"
    ref={reportRef}>

      {/* HEADER */}
      {!token && (
      <div className="report-header d-flex justify-content-between align-items-center">

        <div className="d-flex gap-2">
        <button
          className='btn btn-secondary back-btn'
          data-hide-in-pdf="true"
          onClick={() => navigate(-1)}
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='14'
            height='14'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth='2'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M10 19l-7-7m0 0l7-7m-7 7h18'
            />
          </svg>
        </button>
          <div className="d-flex flex-column">
            <p style={{ fontSize: "24px", fontWeight: 600 }}>
              {defect?.title}
            </p>
            <p>
              <span className="gap-1 hour d-flex align-items-center"
              data-hide-in-pdf="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                {timeAgo(defect.created_at)}
              </span>
            </p>
          </div>

          {/* Dropdown */}
          <div className="dropdown"
            data-hide-in-pdf="true">
            <button
              className="btn p-1 dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="6.062" cy="11.556" r="1.458" fill="#565C66" />
                <circle cx="11.894" cy="11.556" r="1.458" fill="#565C66" />
                <circle cx="17.727" cy="11.556" r="1.458" fill="#565C66" />
              </svg>
            </button>

            <ul className="dropdown-menu">
              {!token && (<li>
                <button className="dropdown-item" onClick={() => setShowShareModal(true)} >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    xmlns="http://www.w3.org/2000/svg"
                    className="me-2"
                  >
                    <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
                    <polyline points="16 6 12 2 8 6" />
                    <line x1="12" y1="2" x2="12" y2="15" />
                  </svg>
                  Share
                </button>
              </li>)}

              <li>
                <button className="dropdown-item" onClick={downloadReportAsPDF}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    xmlns="http://www.w3.org/2000/svg"
                    className="me-2"
                  >
                    <path d="M12 3v12m0 0l4-4m-4 4l-4-4" />
                    <path d="M4 19h16" />
                  </svg>
                  Download as PDF
                </button>
              </li>

              {/* <li>
                <a className="dropdown-item" href="#">
                  Delete
                </a>
              </li> */}
            </ul>
          </div>
        </div>
      </div>
      )}
      {token && (
        <div className="d-flex justify-content-center" style={{ padding: "20px 0" }}>
          <h1 style={{ fontSize: "24px", fontWeight: 600, margin: 0 }}>
            {defect?.title}
          </h1>
        </div>
      )}

      {showDisclaimer && (
      <div className="d-flex justify-content-center">
        <div className="border-blk mb-0 mt-5 p-2" style={{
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
      )}
      {/* REPORT BODY */}
      <div
        className="d-flex justify-content-center"       
      >
        <div
          className="border-blk p-3 mt-3"
          style={{
            width: "75%",
            // NOTE: inline styles can't handle media queries
            // Mobile width (100%) would need JS if required
          }}
        >
          {/* HEADER */}
          <div className="mb-3 gap-3 d-flex justify-content-between align-items-start"
          data-hide-in-pdf="true">
            <h1
              style={{
                fontWeight: 600,
                fontSize: "20px",
                lineHeight: "28px",
              }}
            >
              {userComment?.user_comment}
            </h1>

            <div className="d-flex align-items-center gap-2">
              <div
                className="d-flex align-items-center gap-1"
                data-hide-in-pdf="true"
                style={{
                  gap: "5px",
                  whiteSpace: "nowrap",
                  fontWeight: 700,
                  fontSize: "12px",
                  color: "var(--text-secondary)",
                }}
              >
                <span>
                  <img src={ai} alt="AI" />
                </span>
                AI Review
              </div>
            </div>
          </div>

          {/* IMAGE SECTION */}
          <div className="mb-3">
            <div
              className="mb-1"
              style={{
                fontWeight: 600,
                fontSize: "16px",
                color: "var(--text-secondary)",
                marginBottom: "8px", 
              }}
            >
              Image
            </div>

            {imageUrl && (
              <img
                src={imageUrl}
                alt="Uploaded"
                onClick={() => openImagePreview(0)}
                style={{
                  width: "100%",
                  maxWidth: "190px",
                  height: "170px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                  cursor: "pointer",
                  transition: "transform 0.2s ease-in-out",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            )}
          </div>

          {/* REPORT CONTENT */}
          <div className="mb-4">
            <div className="mb-3">
              <p style={{ fontWeight: 600 }}>Observations</p>

              <p
                className="mb-3"
                style={{
                  fontWeight: 400,
                  fontSize: "14px",
                }}
              >
                {(() => {
                  const obs = report?.observations;
                  if (!obs || (Array.isArray(obs) && obs.length === 0)) {
                    return (
                      <span
                        style={{
                          color: "#522a17",
                          fontStyle: "italic",
                          fontWeight: 600,
                        }}
                      >
                        No observations found.
                      </span>
                    );
                  }

                  if (typeof obs === "string") {
                    return obs.split("\n").map((line, i) => (
                      <span
                        key={i}
                        style={{
                          color: "#522a17",
                          fontStyle: "italic",
                          fontWeight: 600,
                        }}
                      >
                        {line}
                        <br />
                      </span>
                    ));
                  }

                  if (Array.isArray(obs)) {
                    return obs.map((line, i) => (
                      <span
                        key={i}
                        style={{
                          color: "#522a17",
                          fontStyle: "italic",
                          fontWeight: 600,
                        }}
                      >
                        {line}
                        <br />
                      </span>
                    ));
                  }

                  return null;
                })()}
              </p>

              {/* FINDINGS */}
              <div className="d-flex align-items-center gap-2">
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: "#ec461d",
                  }}
                  data-hide-in-pdf="true"
                />
                <p style={{ fontWeight: 600 }}>Findings</p>
              </div>

              <p
                className="mb-3"
                style={{
                  fontWeight: 400,
                  fontSize: "14px",
                }}
              >
                {(() => {
                  const findings = report?.findings;
                  if (!findings || (Array.isArray(findings) && findings.length === 0)) {
                    return (
                      <span
                        style={{
                          color: "#522a17",
                          fontStyle: "italic",
                          fontWeight: 600,
                        }}
                      >
                        No findings found.
                      </span>
                    );
                  }

                  if (typeof findings === "string") {
                    return findings.split("\n").map((line, i) => (
                      <span
                        key={i}
                        style={{
                          color: "#522a17",
                          fontStyle: "italic",
                          fontWeight: 600,
                        }}
                      >
                        {line}
                        <br />
                      </span>
                    ));
                  }

                  if (Array.isArray(findings)) {
                    return findings.map((line, i) => (
                      <span
                        key={i}
                        style={{
                          color: "#522a17",
                          fontStyle: "italic",
                          fontWeight: 600,
                        }}
                      >
                        {line}
                        <br />
                      </span>
                    ));
                  }

                  return null;
                })()}
              </p>
            </div>

            {/* ACTIONS */}
            <div className="mb-4">
              <div className="d-flex align-items-center gap-2">
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: "#a2b81c",
                  }}
                  data-hide-in-pdf="true"
                />
                <p style={{ fontWeight: 600 }}>Actions Required</p>
              </div>

              <p
                style={{
                  fontWeight: 400,
                  fontSize: "14px",
                }}
              >
                {(() => {
                  const action = report?.action_required;
                  if (!action || (Array.isArray(action) && action.length === 0)) {
                    return <span>No action required found.</span>;
                  }

                  if (typeof action === "string") {
                    return action.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        <br />
                      </span>
                    ));
                  }

                  if (Array.isArray(action)) {
                    return action.map((line, i) => (
                      <span key={i}>
                        {line}
                        <br />
                      </span>
                    ));
                  }

                  return null;
                })()}
              </p>
            </div>

            {/* NCC DETAILS */}
           {nccDetails && (
            <div
              style={{
                marginTop: "24px",
                fontSize: "14px",
                fontFamily: "Arial, sans-serif",
                color: "#000",
                pageBreakInside: "avoid",
                breakInside: "avoid",
              }}
            >
              {/* MAIN HEADER */}
              <h4
                style={{
                  fontWeight: 700,
                  marginBottom: "8px",
                  color: "#000",
                }}
              >
                NCC Enrichment Analysis
              </h4>

              <p style={{ marginTop: "8px", marginBottom: "16px", color: "#000" }}>
                <strong>Context:</strong> {nccDetails.ncc_context}
              </p>

              {/* COMPLIANCE SECTION */}
              <div style={{ marginTop: "16px" }}>
                <h5
                  style={{
                    fontWeight: 600,
                    marginBottom: "12px",
                    color: "#000",
                  }}
                >
                  Compliance Analysis
                </h5>

                {nccDetails.compliance_analysis?.map((item: any, index: number) => (
                  <div
                    key={index}
                    style={{
                      border: "1px solid #000",
                      padding: "12px",
                      borderRadius: "4px",
                      marginBottom: "12px",
                      pageBreakInside: "avoid",
                      breakInside: "avoid",
                    }}
                  >
                    <p style={{ marginBottom: "6px", color: "#000" }}>
                      <strong>Finding:</strong> {item.finding}
                    </p>

                    <p style={{ marginBottom: "6px", color: "#000" }}>
                      <strong>Judgement:</strong>{" "}
                      <span
                        style={{
                          display: "inline-block",
                          padding: "3px 8px",
                          borderRadius: "4px",
                          fontSize: "12px",
                          fontWeight: 600,
                          color: "#fff",
                          backgroundColor:
                            item.judgement === "Complies"
                              ? "#198754"
                              : item.judgement === "Violates"
                              ? "#dc3545"
                              : "#6c757d",
                        }}
                      >
                        {item.judgement}
                      </span>
                    </p>

                    <p style={{ marginBottom: "6px", color: "#000" }}>
                      <strong>Reasoning:</strong> {item.reasoning}
                    </p>

                    {item.relevant_ncc?.length > 0 && (
                      <div style={{ marginTop: "8px", color: "#000" }}>
                        <strong>Relevant NCC Clauses:</strong>
                        <ul style={{ marginTop: "6px", paddingLeft: "18px" }}>
                          {item.relevant_ncc.map((ncc: string, i: number) => (
                            <li key={i} style={{ marginBottom: "4px" }}>
                              {ncc}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* FINAL SUMMARY */}
              <div style={{ marginTop: "16px", color: "#000" }}>
                <p
                  style={{
                    fontWeight: 600,
                    marginBottom: "4px",
                  }}
                >
                  Final Summary
                </p>
                <p>{nccDetails.final_summary}</p>
              </div>
            </div>
          )}


          </div>

          {!token && (
            <div className="d-flex justify-content-end"
             data-hide-in-pdf="true">

              <button
                className="btn btn-primary"
                onClick={() => setOpen(true)}
              >
                Re-evaluate
              </button>
            </div>
          )}
        </div>
      </div>


      {/* IMAGE PREVIEW MODAL */}
      {showModal && (
        <ImagePreviewModal
          images={[imageUrl]}
          initialIndex={selectedIndex}
          onClose={() => setShowModal(false)}
          width="190vw"
        />
      )}

      <ReEvaluation
        open={open}
        onAnalyze={handleAnalyze}
        onCancel={() => setOpen(false)}

      />
      {/* Share Modal */}
      {id && <ShareModal
        show={showShareModal}
        onClose={() => setShowShareModal(false)}
        pageUrl={null}
        type="defect-report"
        object_id={id}
      />}

    </div>
  );
};