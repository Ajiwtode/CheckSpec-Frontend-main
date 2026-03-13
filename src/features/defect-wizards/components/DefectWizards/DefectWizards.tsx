import React, { useEffect, useState, useCallback, useRef } from "react";
import { DefectCard } from "./DefectCard";
import { UploadModal } from "./UploadModal";
import { PhotoDescriptionModal } from "./PhotoDescriptionModal";
import { Header } from "./Header";
import { listDefectWizards, analyzeDefectWizards } from "../../services";
import { useNavigate } from "react-router-dom";
import { showToast } from "../../../../utils/toastr/ToastNotification";
import { debounce } from "@/utils/debounce";
import ShareModal from "@/components/ShareModal";

export const DefectWizards: React.FC = () => {
    const [defects, setDefects] = useState<any[]>([]);
    const [page, setPage] = useState(1);
    const [rowsPerPage] = useState(10);
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [file, setFile] = useState<File | null>(null);
    const [userInput, setUserInput] = useState("");
    const [showModal, setShowModal] = useState(false)
    const [activeShare, setActiveShare] = useState<string | null>(null);
    const navigate = useNavigate();
    const loaderRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500);
        return () => clearTimeout(handler);
    }, [search]);

    useEffect(() => {
        setPage(1);
        setDefects([]);
        setHasMore(true);
    }, [debouncedSearch]);

    useEffect(() => {
        if (page < 0) return;
        fetchDefects(page, rowsPerPage, debouncedSearch, page === 1);
    }, [page, debouncedSearch]);

    const fetchDefects = async (currentPage: number, pageSize: number, searchParam: string, isNewSearch: boolean) => {
        try {
            if (loading) return;
            setLoading(true);

            const res = await listDefectWizards({
                page: currentPage,
                page_size: pageSize,
                search: searchParam
            });

            if (res && Array.isArray(res.results)) {
                setDefects(prev => isNewSearch ? res.results : [...prev, ...res.results]);
                if (res.total_pages) {
                    setHasMore(currentPage < res.total_pages);
                } else {
                    setHasMore(false)
                }
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!loaderRef.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && hasMore && !loading && defects.length > 0) {
                    setPage(prev => prev + 1);
                }
            },
            { threshold: 1 }
        );
        observer.observe(loaderRef.current);
        return () => observer.disconnect();
    }, [hasMore, loading, defects.length]);

    // File size limits (in bytes)
    const MIN_SIZE = 10 * 1024; // 250 KB
    const MAX_SIZE = 50 * 1024 * 1024; // 10 MB
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const validTypes = ["image/jpeg", "image/png"];

        // Validate file type
        if (!validTypes.includes(file.type)) {
            alert("Only JPG and PNG files are allowed.");
            event.target.value = "";
            return;
        }

        // Validate file size
        if (file.size < MIN_SIZE || file.size > MAX_SIZE) {
            alert("File size must be between 250KB and 10MB.");
            event.target.value = "";
            return;
        }
        setFile(file);
        // ✅ Valid file
        console.log("Selected file:", file);
        const modalEl = document.getElementById("uploadImgModal");
        if (modalEl) {
            const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);
            modalInstance.hide();
        }
        const modalEl1 = document.getElementById("photoDescriptionModal");
        if (modalEl1) {
            const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl1);
            modalInstance.show();
        }
    };

    const handleAnalyze = async () => {
        try {
            console.log("User Input:", userInput);
            console.log("file:", file);

            const formData = new FormData();
            if (file) {
                formData.append("uploaded_file", file);
            }
            formData.append("user_comment", userInput);
            formData.append("defect_type", "temporary");
            formData.append("title", file?.name);

            const result = await analyzeDefectWizards(formData);
            console.log("Analyze Result:", result);

            if (result?.status === 201) {
                const modalEl1 = document.getElementById("photoDescriptionModal");
                if (modalEl1) {
                    const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl1);
                    modalInstance.hide();
                }

                const id = result.data.id;
                navigate('/defect-wizards/' + id);
            }
        } catch (error: any) {
            const message =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while analyzing. Please try again later.";

            console.error("Analyze Error:", message);
            showToast("error", message);
        }
    };



    const handleOpenShareMenu = (data) => {
        setActiveShare(data.id);
        setShowModal(true);

    }
    return (
        <div className="">
            {/* Sticky header using Bootstrap */}
            <div className="sticky-top bg-white" style={{ zIndex: "0" }}>
                <Header handleSearch={(val: any) => setSearch(val)} />
            </div>


            {/* Scrollable container */}
            <div
                className="flex-grow-1"
            >
                <div className="row">
                    {defects.map(item => (
                        <div key={item.id} className="mb-4 col-sm-4 col-lg-3 col-xxl-2 d-flex">
                            <DefectCard item={item} handleOpen={() => handleOpenShareMenu(item)} />
                        </div>
                    ))}
                </div>

                {hasMore && (
                    <div ref={loaderRef} className="text-center py-4">
                        <span>{loading ? "Loading more..." : ""}</span>
                    </div>
                )}
                {!hasMore && !loading && (
                    <div className="text-center py-4">
                        <span>{defects.length === 0 ? "No defects found" : "No more defects"}</span>
                    </div>
                )}
            </div>

            <UploadModal

                handleFileChange={handleFileChange}


            />
            {/* Share Modal */}
            <ShareModal
                show={showModal}
                onClose={() => setShowModal(false)}
                pageUrl={null}
                type="defect-report"
                object_id={activeShare}
            />

            {/* Photo Description Modal */}
            <PhotoDescriptionModal
                file={file}
                handleInputChange={(e) => setUserInput(e.target.value)}
                handleAnalyze={handleAnalyze}
            />
        </div>
    );
};
