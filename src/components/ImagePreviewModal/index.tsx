import React, { useState } from "react";

export const ImagePreviewModal = ({ images = [], initialIndex = 0, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") handleNext(e as any);
    if (e.key === "ArrowLeft") handlePrev(e as any);
    if (e.key === "Escape") onClose();
  };

  React.useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!images?.length) return null;

  return (
    <div
      className="modal show fade"
      style={{
        display: "block",
        backgroundColor: "rgba(0,0,0,0.85)",
        zIndex: 1050000,
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        overflow: "auto",
      }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        style={{ maxWidth: "90vw", margin: "0 auto" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content bg-transparent border-0 text-center position-relative">
          {/* Close Button */}
          <button
            type="button"
            className="btn-close position-absolute"
            aria-label="Close"
            onClick={onClose}
            style={{
              top: "15px",
              right: "15px",
              backgroundColor: "rgba(255,255,255,0.8)",
              borderRadius: "50%",
              padding: "10px",
              zIndex: 1060000,
            }}
          ></button>

          {/* Image */}
          <img
            src={images[currentIndex]}
            alt={`Preview ${currentIndex + 1}`}
            className="img-fluid rounded shadow-lg"
            style={{
              maxHeight: "85vh",
              maxWidth: "100%",
              objectFit: "contain",
              borderRadius: "8px",
            }}
          />

          {/* Navigation Buttons */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="btn position-absolute"
                style={{
                  top: "50%",
                  left: "20px",
                  transform: "translateY(-50%)",
                  backgroundColor: "rgba(255,255,255,0.7)",
                  borderRadius: "50%",
                  padding: "10px",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                onClick={handleNext}
                className="btn position-absolute"
                style={{
                  top: "50%",
                  right: "20px",
                  transform: "translateY(-50%)",
                  backgroundColor: "rgba(255,255,255,0.7)",
                  borderRadius: "50%",
                  padding: "10px",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}

          {/* Image Counter */}
          {images.length > 1 && (
            <div
              style={{
                position: "absolute",
                bottom: "15px",
                left: "50%",
                transform: "translateX(-50%)",
                color: "#fff",
                background: "rgba(0,0,0,0.4)",
                borderRadius: "12px",
                padding: "4px 10px",
                fontSize: "14px",
              }}
            >
              {currentIndex + 1} / {images.length}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
