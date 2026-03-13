import React from "react";

interface PhotoDescriptionModalProps {
    file: File | null; // File passed as prop
    handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    handleAnalyze?: () => void; // Optional analyze handler
}

export const PhotoDescriptionModal: React.FC<PhotoDescriptionModalProps> = ({ file, handleInputChange, handleAnalyze }) => {
    // If file exists, create a temporary URL for the image
    const url = file ? URL.createObjectURL(file) : "";

    // Get file name and size (in MB, rounded to 1 decimal)
    const fileName = file ? file.name : "No file";
    const fileSize = file && file.size > 0 ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` : "0.0 MB";

    return (
        <div className="modal fade"
            id="photoDescriptionModal"
            tabIndex={-1}
            aria-labelledby="photoDescriptionLabel"
            aria-hidden="true">

            <div className="modal-dialog modal-dialog-centered photoDescription-modal">
                <div className="modal-content">
                    <div className="modal-header border-bottom pb-3 align-items-start">
                        <div>
                            <h4 className="modal-title fs-5">Photo Description</h4>
                            <p className="modal-subtitle">
                                Please give a brief description to help identify specific areas in the photos
                            </p>
                        </div>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        <div className="row">
                            <div className="col-md-12">
                                <div className="photo-description-card p-3 border-blk">
                                    <div className="d-flex gap-3 mb-3">
                                        <div className="photo position-relative">
                                            {file ? (
                                                <img src={url} alt={fileName} />
                                            ) : (
                                                <p>No image selected</p>
                                            )}
                                            <button type="button" className="btn-close position-absolute" data-bs-dismiss="modal" aria-label="Close"></button>
                                        </div>
                                        <div className="photo-name">
                                            <p className="file-name">{fileName}</p>
                                            <p className="file-size">{fileSize}</p>
                                        </div>
                                    </div>
                                    <textarea onChange={(e) => handleInputChange(e)} className="form-control" placeholder="Area description here..." />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer d-flex align-items-center justify-content-between gap-3 btn-block mb-3">
                        {/* <button className="btn gap-2 d-flex align-items-center">
                            Add More
                        </button> */}
                        <div className="d-flex gap-3">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                            <button type="button" onClick={() => handleAnalyze()} className="btn btn-primary">Analyze</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
