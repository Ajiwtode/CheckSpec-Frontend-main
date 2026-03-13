import React from "react";
import {
    FaWhatsapp,
    FaTelegramPlane,
    FaFacebookMessenger,
    FaEnvelope,
    FaLink,
} from "react-icons/fa";
import { generateShareUrls } from "./service";
import { showToast } from "@/utils/toastr/ToastNotification";

interface Props {
    show: boolean;
    onClose: () => void;
    pageUrl: string | null;
    type: string | null;
    object_id: string | null;
}

const ShareModal: React.FC<Props> = ({ show, onClose, pageUrl, type, object_id }) => {
    if (!show) return null;
    // if (!pageUrl) {
    //     alert("No URL to share!");
    // };
    // Close modal after copy
    // iOS-compatible clipboard and sharing functions
const copyToClipboard = async (url: string) => {
    try {
        // Try modern clipboard API first
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(url);
            alert("Link copied!");
            onClose();
            return;
        }
        
        // iOS Safari fallback - must be in user gesture
        const textArea = document.createElement("textarea");
        textArea.value = url;
        textArea.style.position = "absolute";
        textArea.style.left = "-9999px";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        
        textArea.select();
        textArea.setSelectionRange(0, 99999); // For mobile devices
        
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) {
            alert("Link copied!");
        } else {
            throw new Error("Copy failed");
        }
        onClose();
    } catch (err) {
        console.error('Failed to copy:', err);
        // Show the URL so user can copy manually
        prompt("Copy this link:", url);
        onClose();
    }
};

// iOS-compatible link opening
const openAndClose = (url: string) => {
    // iOS Safari needs immediate user interaction
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onClose();
};

    const shareUrls = {
        whatsapp: (url: string) => `https://wa.me/?text=${encodeURIComponent(url)}`,
        telegram: (url: string) => `https://t.me/share/url?url=${encodeURIComponent(url)}`,
        messenger: (url: string) => `fb-messenger://share?link=${encodeURIComponent(url)}`,
        email: (url: string) => `mailto:?subject=Check this out&body=${encodeURIComponent(url)}`,
    };

    const generateToken = async (
        share_channel: keyof typeof shareUrls | "link"
    ) => {
        try {
            // ---------- CASE 1: pageUrl already exists ----------
            if (pageUrl) {
                if (share_channel === "link") {
                   await copyToClipboard(pageUrl); // Add await
                } else {
                    const url = shareUrls[share_channel](pageUrl);
                    openAndClose(url);
                }
                return;
            }

            // ---------- CASE 2: pageUrl doesn't exist -> request token ----------
            const payload = {
                object_type: type,
                object_id,
                share_channel,
            };

            const res = await generateShareUrls(payload);
            const share_url = res?.data?.data?.share_url;

            if (!share_url) {
                throw new Error("Failed to generate share URL.");
            }

            if (share_channel === "link") {
                await copyToClipboard(share_url); 
            } else {
                const url = shareUrls[share_channel](share_url);
                openAndClose(url);
            }
        } catch (err: any) {
            console.error("Error generating share token:", err);
            showToast(
                "error",
                err?.message || "Something went wrong while generating share link."
            );
            return null;
        }
    };

    return (
        <>
            <div className="modal d-block" tabIndex={-1}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content p-3">

                        <div className="modal-header border-0">
                            <h5 className="modal-title">Share</h5>
                            <button type="button" className="btn-close" onClick={onClose}></button>
                        </div>

                        <div className="modal-body d-flex justify-content-around">

                            <div
                                className="btn btn-success rounded-circle p-3"
                                onClick={() => generateToken("whatsapp")}
                            >
                                <FaWhatsapp size={24} />
                            </div>

                            <div
                                className="btn btn-info text-white rounded-circle p-3"
                                onClick={() => generateToken("telegram")}
                            >
                                <FaTelegramPlane size={24} />
                            </div>

                            <div
                                className="btn rounded-circle p-3"
                                style={{ background: "#0084FF", color: "white" }}
                                onClick={() => generateToken("messenger")}
                            >
                                <FaFacebookMessenger size={24} />
                            </div>

                            <div
                                className="btn btn-secondary rounded-circle p-3"
                                onClick={() => generateToken("email")}
                            >
                                <FaEnvelope size={24} />
                            </div>

                            <div
                                className="btn btn-dark rounded-circle p-3"
                                onClick={() => generateToken("link")}
                            >
                                <FaLink size={24} />
                            </div>

                        </div>

                        <div className="modal-footer border-0 justify-content-center">
                            <button className="btn btn-outline-secondary" onClick={onClose}>
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            <div className="modal-backdrop fade show"></div>
        </>
    );
};

export default ShareModal;
