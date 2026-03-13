import React from "react";
import { timeAgo } from "../../utils/dateFormats";

const ScanCard = ({ scan, handleViewReport, openDeleteModal }) => {
    const product_details=JSON.parse(JSON.stringify(scan?.product_details[0]))


    console.log("scan",scan?.product_details)
    return (
        <div
            className="scan-card d-flex border-blk p-3 justify-content-between"
            onClick={() => { handleViewReport(scan) }}
            style={{ cursor: 'pointer' }}
        >
            <div className="d-flex flex-wrap gap-3">
                <img
                    src={product_details?.image_link}
                    alt=""
                />
                <div className="scan-details">
                    <p className="scan-code mb-1 d-flex align-items-center gap-2">
                        <span className="barcode-icon"> {/* barcode SVG here */} </span>
                        {product_details?.title}
                    </p>
                    <p className="product-name">{scan?.ncc_category}</p>
                    {/* <p className="product-detail">Ceramic glue mixture</p> */}
                    <p className="d-flex status align-items-center gap-2 flex-wrap">
                        <span className={`${scan?.verdict} d-flex gap-1 align-items-center`}>
                            {scan?.verdict === "non-compliant" && "Non-Compliant"}
                            {scan?.verdict === "attention" && "Attention"}
                            {scan?.verdict === "rejected" && "Rejected"}
                            {scan?.verdict === "compliant" && "Compliant"}
                            {scan?.verdict === 'unknown' && "Unknown"}
                        </span>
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
                            {timeAgo(new Date(scan?.created_at))}
                        </span>
                    </p>
                </div>
            </div>
            <div className="d-flex gap-1 align-items-start">
                <button className="btn p-1 " onClick={e => { e.stopPropagation(); openDeleteModal(scan.id); }} >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="16" height="16">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default ScanCard;
