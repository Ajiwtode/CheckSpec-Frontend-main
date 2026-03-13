import React from "react";

const ScanModal = ({ ai, report }) => {
    // Example: replace this with your actual data prop if needed
    // const product = {
    //     id: "935c8c71-531f-4d92-94e1-5852c938e518",
    //     is_active: true,
    //     is_deleted: false,
    //     created_at: "2025-10-10T10:09:13.119489Z",
    //     updated_at: "2025-10-10T10:09:13.119529Z",
    //     pid: "sprayfix",
    //     title: "Spray Fix Cytology Fixative Aerosol Container - Ancillaries",
    //     link: "https://shop.leicabiosystems.com/us/histology-consumables/ancillaries/pid-spray-fix-cytology-fixative-aerosol-container",
    //     image_link:
    //         "https://shop.leicabiosystems.com/INTERSHOP/static/WFS/LBS-LBSUS-Site/-/LBS/en_US/spray_fix_cytology_jpg.jpg",
    //     snippet:
    //         "Spray Fix Cytology Fixative Aerosol Container is a cytology fixative that combines the desirable features of ethyl alcohol with those of polyethylene glycol.",
    //     ncc_product_name:
    //         "Spray Fix Cytology Fixative Aerosol Container - Ancillaries",
    //     ncc_category: "Materials",
    //     compliance_summary:
    //         "The product is a chemical fixative and does not fall under the typical construction materials regulated by the NCC.",
    //     strengths: [
    //         "Contains ethyl alcohol which is a common fixative",
    //         "Combines features of polyethylene glycol for enhanced performance",
    //     ],
    //     weaknesses: [
    //         "Not specifically categorized under NCC construction materials",
    //         "Potential safety and handling issues not addressed in NCC guidelines",
    //     ],
    //     verdict: "Possibly Non-Compliant",
    //     user: "2c963d82-829b-4fd8-aa34-352e6f0f7ad9",
    // };

    return (
        <div
            className="modal fade"
            id="scanProductModal"
            tabIndex={-1}
            aria-labelledby="scanProductLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered scanProduct-modal">
                <div className="modal-content">
                    <div className="modal-header align-items-start">
                        <div className="d-flex gap-2">
                            <div className="d-flex flex-column">
                                <h4
                                    className="modal-title fs-5 gap-2 d-flex"
                                    id="exampleModalLabel"
                                >
                                    <span className="barcode-icon">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            version="1.1"
                                            width="16"
                                            height="16"
                                            viewBox="0 0 511.626 511.627"
                                        >
                                            <g>
                                                <path
                                                    d="M134.761 54.816h17.699v401.707h-17.699zM98.786 54.816h8.848v401.707h-8.848zM197.568 54.816h8.852v401.707h-8.852zM179.581 54.816h8.852v401.707h-8.852zM26.84 54.816h9.136v401.707H26.84zM53.959 54.816h8.851v401.707h-8.851zM0 54.816h17.987V456.81H0zM215.557 54.816h8.852v401.707h-8.852zM394.856 54.816h17.986v401.707h-17.986zM439.966 54.816h26.837v401.707h-26.837zM475.653 54.816h9.134v401.707h-9.134zM493.64 54.816h17.986V456.81H493.64zM332.045 54.816h17.987v401.707h-17.987zM368.019 54.816h17.987v401.707h-17.987zM296.072 54.816h17.986v401.707h-17.986zM251.243 54.816h17.989v401.707h-17.989z"
                                                    fill="#000000"
                                                ></path>
                                            </g>
                                        </svg>
                                    </span>
                                    {report?.pid}
                                </h4>
                                {/* <p>
                                    <span className="gap-1 hour d-flex align-items-center">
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
                                        1 hour ago
                                    </span>
                                </p> */}
                            </div>
                            <div className="dropdown no-arrow">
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
                                        <circle
                                            cx="6.06206"
                                            cy="11.5557"
                                            r="1.45805"
                                            fill="#565C66"
                                        />
                                        <circle
                                            cx="11.8943"
                                            cy="11.5557"
                                            r="1.45805"
                                            fill="#565C66"
                                        />
                                        <circle
                                            cx="17.7265"
                                            cy="11.5557"
                                            r="1.45805"
                                            fill="#565C66"
                                        />
                                    </svg>
                                </button>
                                <ul className="dropdown-menu">
                                    <li>
                                        <a className="dropdown-item" href="#">
                                            Delete
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                        ></button>
                    </div>
                    <div className="modal-body">
                        <div className="row">
                            {/* Left card */}
                            <div className="col-md-4">
                                <div className="scan-card d-flex border-blk flex-wrap gap-3 p-3">
                                    <img src={report?.image_link} alt={report?.title} />
                                    <div className="scan-details">
                                        <p className="product-name">{report?.title}</p>
                                        <p className="product-detail">{report?.snippet}</p>
                                        <p className="d-flex status align-items-center gap-2 flex-wrap">
                                            <span
                                                className={`${report?.verdict === "Compliant"
                                                    ? "success"
                                                    : "error"
                                                    } gap-1 d-flex align-items-center`}
                                            >
                                                <svg
                                                    width="14"
                                                    height="15"
                                                    viewBox="0 0 14 15"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <circle cx="7" cy="7.5" r="7" fill="white" />
                                                    <path
                                                        d="M4 7.5L6.08333 9.58333L9.83333 5"
                                                        stroke={
                                                            report?.verdict === "Compliant"
                                                                ? "#A2B81C"
                                                                : "#D9534F"
                                                        }
                                                        strokeWidth="1.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                                {report?.verdict}
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right panel */}
                            <div className="col-md-8 analyze-report-page">
                                <div className="report d-flex justify-content-center">
                                    <div className="report-item w-100 border-blk p-3">
                                        <div className="header mb-3">
                                            <div className="ai-review">
                                                <span>
                                                    <img src={ai} alt="" />
                                                </span>
                                                AI Review
                                            </div>
                                        </div>

                                        <div className="report-content mb-3">
                                            <div className="section mb-3">
                                                <p className="section-title">Product overview</p>
                                                <p className="observation-text mb-3">
                                                    {report?.compliance_summary}
                                                </p>

                                                <p className="section-title">Strengths</p>
                                                <ul className="observation-text">
                                                    {report?.strengths.map((s, i) => (
                                                        <li key={i}>{s}</li>
                                                    ))}
                                                </ul>

                                                <p className="section-title">Weaknesses</p>
                                                <ul className="observation-text">
                                                    {report?.weaknesses.map((w, i) => (
                                                        <li key={i}>{w}</li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="actions-section">
                                                <p className="section-title">Compliance evaluation</p>
                                                <div className="observation-text">
                                                    <p>
                                                        Category:{" "}
                                                        <strong>{report?.ncc_category}</strong>
                                                    </p>
                                                    <p>
                                                        Product Name:{" "}
                                                        <strong>{report?.ncc_product_name}</strong>
                                                    </p>
                                                    <a
                                                        href={report?.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        View Product Details
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScanModal;
