import React, {useState, useRef,useEffect } from "react";
import uploadimg from "../../../../assets/images/upload-img.png";

interface UploadModalProps {
    handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ handleFileChange }) => {

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);


    const [dragActive, setDragActive] = React.useState(false);
    const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
    const [showCamera, setShowCamera] = useState(false);
    const [stream, setStream] = useState<MediaStream | null>(null);


    const handleFileSelect = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    // create/revoke preview URL for selected image
    React.useEffect(() => {
        if (selectedFile) {
            const url = URL.createObjectURL(selectedFile);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setPreviewUrl(null);
        }
    }, [selectedFile]);

    // handle file change and update preview
    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFileChange(e);
        const file = e.target.files?.[0];
        if (file) setSelectedFile(file);
    };

    const startCamera = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: "environment" } 
            });
            setStream(mediaStream);
            setShowCamera(true);
             setTimeout(() => {
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
                videoRef.current.onloadedmetadata = () => {
                    videoRef.current?.play();
                };
                       }
        }, 100);
            
        } catch (error) {
            alert("No camera found");
            console.error("Camera access error:", error);
        }
    };

    const stopCamera = () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
                setStream(null);
            }
            setShowCamera(false);
        };


    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const canvas = canvasRef.current;
            const video = videoRef.current;
            const context = canvas.getContext('2d');

            if (video.videoWidth === 0 || video.videoHeight === 0) {
            alert("Camera not ready, please try again");
            return;
        }
        
            
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            
            if (context) {
                context.drawImage(video, 0, 0);
                canvas.toBlob((blob) => {
                    if (blob) {
                        const file = new File([blob], `camera-${Date.now()}.jpg`, { type: 'image/jpeg' });
                        setSelectedFile(file);
                        const event = { target: { files: [file] } } as React.ChangeEvent<HTMLInputElement>;
                        handleFileChange(event);
                        stopCamera();
                    }
                }, 'image/jpeg', 0.97);
            }
        }
    };

    useEffect(() => {
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [stream]);

    return (
        <div
            className="modal"
            id="uploadImgModal"
            tabIndex={-1}
            aria-labelledby="uploadImgLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered uploadImg-modal">
                <div className="modal-content">
                    <div className="modal-header">
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                            onClick={() => {
                            stopCamera();
                            setSelectedFile(null);
                            setPreviewUrl(null);
                            if (fileInputRef.current) {
                                fileInputRef.current.value = "";
                            }
                        }}
                    ></button>
                    </div>
                    <div className="modal-body text-center">
                        <div className="delete-img d-flex p-0 mx-auto">
                            <img src={uploadimg} alt="" style={{ width: "110px" }} />
                        </div>
                        <h5 className="boldtext">Upload Images</h5>
                        <p className="m-0">
                            Supported Formats: JPG, PNG <br /> Min. 250kb | Max. 10MB
                        </p>
                    </div>
                    <div className="modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3">
                        
                            {showCamera ? (
                            <div className="w-100 text-center">
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    muted
                                    style={{ width: "100%", maxHeight: "300px", borderRadius: "8px", backgroundColor: "#000" }}
                                />
                                <canvas ref={canvasRef} style={{ display: "none" }} />
                                <div className="mt-2 d-flex gap-2 justify-content-center">
                                    <button className="btn btn-primary" onClick={capturePhoto}>
                                        Capture Photo
                                    </button>
                                    <button className="btn btn-secondary" onClick={stopCamera}>
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* Use Camera Button */}
                                <button 
                                    className="btn btn-outline-primary w-100 mb-2 py-3 d-flex align-items-center justify-content-center" 
                                    onClick={startCamera}
                                    disabled={!!selectedFile}
                                    style={{ 
                                        fontSize: "1.1rem", 
                                        fontWeight: "600",
                                        backgroundColor: "#ff6b35",
                                        borderColor: "#ff6b35",
                                        color: "white"
                                    }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" style={{ marginRight: "12px" }}>
                                        <path d="M9 3L7.17 5H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2h-3.17L15 3H9zm3 14a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-2.2a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6z"/>
                                    </svg>
                                    Use Camera
                                     </button>
                            
                        
                        <div
                            className={`rounded p-3 text-center d-flex align-items-center justify-content-center flex-column w-100`}
                            style={{
                                border: `2px dashed ${dragActive ? "#0d6efd" : "#ced4da"}`,
                                background: dragActive ? "rgba(13,110,253,0.03)" : "transparent",
                                cursor: "pointer",
                                minHeight: 120,
                                transition: "all 150ms ease-in-out",
                            }}
                            onClick={handleFileSelect}
                            onDragEnter={(e) => { e.preventDefault(); setDragActive(true); }}
                            onDragLeave={() => setDragActive(false)}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                                e.preventDefault();
                                setDragActive(false);
                                const files = e.dataTransfer.files;
                                if (files.length > 0) {
                                    const event = { target: { files } } as React.ChangeEvent<HTMLInputElement>;
                                    onFileChange(event);
                                }
                            }}
                        >
                            {!selectedFile ? (
                                <>
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 3v10" stroke="#6c757d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M8 7l4-4 4 4" stroke="#6c757d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        <rect x="3" y="13" width="18" height="8" rx="2" stroke="#6c757d" strokeWidth="1.5"/>
                                    </svg>
                                    <p className="mb-1 fw-semibold">Drag & drop an image here</p>
                                    <small className="text-muted">or click to browse — JPG, PNG (max 10MB)</small>
                                </>
                            ) : (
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
                                    <button className="btn btn-sm btn-outline-danger" onClick={(e) => { e.stopPropagation(); setSelectedFile(null); setPreviewUrl(null); fileInputRef.current!.value = ""; }}>Remove</button>
                                </div>
                            )}
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".jpg,.jpeg,.png"
                                style={{ display: "none" }}
                                onChange={onFileChange}
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>
                        </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

