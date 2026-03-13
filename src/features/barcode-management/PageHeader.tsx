import React from "react";

import { Modal } from "bootstrap";

const PageHeader = ({ handleSearch }) => {

    const openScanModal = () => {
        const modalEl = document.getElementById('uploadImgModal1')
        if (modalEl) {
            const modal = Modal.getOrCreateInstance(modalEl)
            modal.show()
        }
    }

    return (
        <div className="page-head border-bottom pb-3 d-flex justify-content-between align-items-center gap-3 flex-wrap">
            <div>
                <p className="page-title">Scans</p>
                <p className="page-subtitle">Showing a list of scans</p>
            </div>

            <div className="d-flex gap-3">
                <div className="input-group search overflow-hidden">
                    <input
                        type="text"
                        className="form-control border-0 p-0"
                        placeholder="Search"
                        aria-label="Search"
                        onChange={(e) => handleSearch(e.target.value)}
                    />
                    <span className="input-group-text bg-transparent border-0 p-0">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            width="15"
                            height="15"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                            />
                        </svg>
                    </span>
                </div>
                <button
                    className="btn btn-primary gap-2 d-flex align-items-center text-nowrap"
                    // data-bs-toggle="modal"
                    // data-bs-target="#uploadImgModal"
                    onClick={openScanModal}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        strokeWidth="2"
                        width="16"
                        height="16"
                    >
                        <path
                            fillRule="evenodd"
                            d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                            clipRule="evenodd"
                        />
                    </svg>
                    <span className="btn-text">Scan</span>
                </button>
            </div>
        </div>
    );
};

export default PageHeader;
