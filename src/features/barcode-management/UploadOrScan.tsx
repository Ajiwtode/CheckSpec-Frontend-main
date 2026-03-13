import React, { useState, useRef, useEffect } from "react";
import {
    BrowserMultiFormatReader,
    BarcodeFormat,
    DecodeHintType,
} from "@zxing/library";

export default function ScanModal({
    handleFileUpload,
    setBarcode,
    barcode,
    setProductName,
    handleSubmit,
}) {
    const [showCamera, setShowCamera] = useState(false);
    const [activeInput, setActiveInput] = useState(null); // 'file' | 'name' | 'scan'
    const [selectedFile, setSelectedFile] = useState(null);
    const [productName, setName] = useState("");
    const [dragActive, setDragActive] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const fileInputRef = useRef(null);
    const videoRef = useRef(null);
    const codeReader = useRef(null);

    // create/revoke preview URL for selected image
    useEffect(() => {
        if (selectedFile) {
            const url = URL.createObjectURL(selectedFile);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setPreviewUrl(null);
        }
    }, [selectedFile]);

    // Start / stop barcode scanning
    useEffect(() => {
        if (showCamera && videoRef.current) {
            const hints = new Map();
            hints.set(DecodeHintType.POSSIBLE_FORMATS, [
                BarcodeFormat.QR_CODE,
                BarcodeFormat.CODE_128,
                BarcodeFormat.CODE_39,
                BarcodeFormat.EAN_13,
                BarcodeFormat.EAN_8,
            ]);
            codeReader.current = new BrowserMultiFormatReader(hints);
            (async () => {
                try {
                    const devices = await codeReader.current.listVideoInputDevices();
                    if (devices.length === 0) {
                        alert("No camera found");
                        return;
                    }
                    // Prefer back camera (environment) on mobile devices
                    let selectedDeviceId = devices[0].deviceId;
                    if (devices.length > 1) {
                        // Try to find a device labeled as back or environment
                        const backCam = devices.find((d) =>
                            d.label
                                .toLowerCase()
                                .includes("back") ||
                            d.label
                                .toLowerCase()
                                .includes("environment")
                        );
                        if (backCam) selectedDeviceId = backCam.deviceId;
                    }
                    codeReader.current.decodeFromVideoDevice(
                        selectedDeviceId,
                        videoRef.current,
                        (result) => {

                            if (result) {
                                setBarcode(result.getText());
                                codeReader.current?.reset();
                                setShowCamera(false);
                                setActiveInput("scan");
                            }
                        },
                        {
                            video: { facingMode: { exact: "environment" } }
                        }
                    );
                } catch (err) {
                    console.error(err);
                }
            })();
        }

        return () => codeReader.current?.reset();
    }, [showCamera, setBarcode]);

    const handleStartScan = () => {
        setActiveInput("scan");
        setShowCamera(true);
        // reset others
        resetFile();
        resetName();
    };

    const handleStopScan = () => {
        codeReader.current?.reset();
        setShowCamera(false);
    };

    const handleFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setSelectedFile(file);
        setActiveInput("file");
        handleFileUpload(e);
        // reset others
        resetName();
        resetScan();
    };

    const handleNameChange = (e) => {
        setActiveInput("name");
        setName(e.target.value);
        setProductName(e.target.value);
        // reset others
        resetFile();
        resetScan();
    };

    // Reset helpers
    const resetFile = () => {
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const resetName = () => {
        setName("");
        setProductName("");
    };

    const resetScan = () => {
        setBarcode("");
        handleStopScan();
    };

    const handleRemoveCurrent = () => {
        resetFile();
        resetName();
        resetScan();
        setActiveInput(null);
    };

    useEffect(() => {
        const handleReset = () => handleRemoveCurrent();
        window.addEventListener('reset-upload-scan', handleReset);
        return () => window.removeEventListener('reset-upload-scan', handleReset);
      }, []);

    return (
        <>
            <div
                className="modal fade"
                id="uploadImgModal1"
                tabIndex={-1}
                aria-labelledby="uploadImgModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="uploadImgModalLabel">
                                Scan or Upload
                            </h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                                onClick={handleStopScan}
                            ></button>
                        </div>

                        <div className="modal-body">
                            {/* Upload Image */}
                            <div className="mb-3">
                                <label className="form-label">Upload Image</label>

                                <div
                                    className={`rounded p-3 text-center mb-2 d-flex align-items-center justify-content-center flex-column`} 
                                    style={{
                                        border: `2px dashed ${dragActive ? "#0d6efd" : "#ced4da"}`,
                                        background: dragActive ? "rgba(13,110,253,0.03)" : "transparent",
                                        cursor: activeInput && activeInput !== "file" ? "not-allowed" : "pointer",
                                        minHeight: 120,
                                        transition: "all 150ms ease-in-out",
                                    }}
                                    onClick={() => {
                                        if (activeInput && activeInput !== "file") return;
                                        fileInputRef.current?.click();
                                    }}
                                    onDragEnter={(e) => { e.preventDefault(); if (!(activeInput && activeInput !== "file")) setDragActive(true); }}
                                    onDragLeave={() => setDragActive(false)}
                                    onDragOver={(e) => e.preventDefault()}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        if (activeInput && activeInput !== "file") return setDragActive(false);
                                        setDragActive(false);
                                        const files = e.dataTransfer.files;
                                        if (files.length > 0) {
                                            handleFileSelect({ target: { files } });
                                        }
                                    }}
                                >
                                    {!selectedFile && (
                                        <>
                                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12 3v10" stroke="#6c757d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                                <path d="M8 7l4-4 4 4" stroke="#6c757d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                                <rect x="3" y="13" width="18" height="8" rx="2" stroke="#6c757d" strokeWidth="1.5"/>
                                            </svg>
                                            <p className="mb-1 fw-semibold">Drag & drop an image here</p>
                                            <small className="text-muted">or click to browse — JPG, PNG, GIF (max 5MB)</small>
                                        </>
                                    )}

                                    {selectedFile && activeInput === "file" && (
                                        <div className="d-flex align-items-center w-100 justify-content-between">
                                            <div className="d-flex align-items-center">
                                                {previewUrl ? (
                                                    <img src={previewUrl} alt="preview" style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 6, marginRight: 12 }} />
                                                ) : (
                                                    <div style={{ width: 64, height: 64, background: "#f8f9fa", borderRadius: 6, marginRight: 12 }} />
                                                )}
                                                <div className="text-start">
                                                    <div className="fw-semibold">{selectedFile.name}</div>
                                                    <small className="text-muted">Click Remove to choose another</small>
                                                </div>
                                            </div>
                                            <button className="btn btn-sm btn-outline-danger" onClick={(e) => { e.stopPropagation(); handleRemoveCurrent(); }}>Remove</button>
                                        </div>
                                    )}

                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="d-none"
                                        ref={fileInputRef}
                                        disabled={activeInput && activeInput !== "file"}
                                        onChange={handleFileSelect}
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                </div>

                                {selectedFile && activeInput === "file" && (
                                    <div className="alert alert-success mt-2 d-flex justify-content-between align-items-center">
                                        <span>{selectedFile.name}</span>
                                        <button
                                            className="btn btn-sm btn-close"
                                            onClick={handleRemoveCurrent}
                                        ></button>
                                    </div>
                                )}
                            </div>

                            {/* Enter Product Name */}
                            <div className="mb-3">
                                <label className="form-label">Enter Product Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={productName}
                                    disabled={activeInput && activeInput !== "name"}
                                    onChange={handleNameChange}
                                />
                                {activeInput === "name" && productName && (
                                    <div className="alert alert-success mt-2 d-flex justify-content-between align-items-center">
                                        <span>Entered: {productName}</span>
                                        <button
                                            className="btn btn-sm btn-close"
                                            onClick={handleRemoveCurrent}
                                        ></button>
                                    </div>
                                )}
                            </div>

                            {/* Scan Barcode */}
                            <div className="mb-3">
                                <button
                                    className="btn btn-secondary w-100 mb-2"
                                    onClick={handleStartScan}
                                    disabled={activeInput && activeInput !== "scan"}
                                >
                                    Scan Barcode
                                </button>

                                {showCamera && (
                                    <div className="border p-2 text-center">
                                        <video
                                            ref={videoRef}
                                            style={{ width: "100%" }}
                                            muted
                                            autoPlay
                                        ></video>
                                        <button
                                            className="btn btn-danger mt-2"
                                            onClick={handleStopScan}
                                        >
                                            Stop
                                        </button>
                                    </div>
                                )}

                                {barcode && activeInput === "scan" && (
                                    <div className="alert alert-success mt-2 d-flex align-items-center justify-content-between">
                                        <span>Barcode: {barcode}</span>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-close ms-2"
                                            onClick={handleRemoveCurrent}
                                        ></button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="modal-footer">
                            {activeInput && (
                                <button
                                    type="button"
                                    className="btn btn-outline-danger me-auto"
                                    onClick={handleRemoveCurrent}
                                >
                                    Remove Current
                                </button>
                            )}
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                                onClick={handleStopScan}
                            >
                                Close
                            </button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => handleSubmit()}
                                disabled={!activeInput}
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
