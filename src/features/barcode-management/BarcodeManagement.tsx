import React, { useEffect, useRef, useState, useCallback } from "react";
import PageHeader from "./PageHeader";
import ScanCard from "./ScanCard";
import UploadOrScan from "./UploadOrScan";
import { deleteBarcode, ListBarcode, ScanBarcode } from "./service";
import { showToast } from "../../utils/toastr/ToastNotification";
import DeleteModal from "../../components/delete";
import { Modal } from "bootstrap";
import { useNavigate } from "react-router-dom";
import { debounce } from "@/utils/debounce";

export interface Scan {
    id: number;
    status: "compliant" | "attention" | "rejected" | "unknown";
}

const BarcodeManagement: React.FC = () => {
    const [barcode, setBarcode] = useState("");
    const [productName, setProductName] = useState("");
    const [list, setList] = useState<Scan[]>([]);
    const [file, setFile] = useState<File | null>(null);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [searchValue, setSearchValue] = useState("");
    const loaderRef = useRef<HTMLDivElement | null>(null);
    const navigate = useNavigate();
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFile(e.target.files?.[0] || null);
    };

    const fetch_barcodeScan = useCallback(async (search = "", pageNum = 1) => {
        try {
            const result = await ListBarcode({ search, page_size: 12, page: pageNum });
            const newData = result?.data?.results || [];

            if (pageNum === 1) setList(newData);
            else setList(prev => [...prev, ...newData]);

            setHasMore(result?.data?.next !== null);
        } catch (error) {
            console.log("Fetch Error:", error);
        }
    }, []);

    useEffect(() => {
        fetch_barcodeScan(searchValue, page);
    }, [page]);

    const handleLoadMore = () => {
        if (hasMore) setPage(prev => prev + 1);
    };

    useEffect(() => {
        if (!loaderRef.current) return;

        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) handleLoadMore();
        });

        observer.observe(loaderRef.current);
        return () => observer.disconnect();
    }, [hasMore]);

    const handleSearch = useRef(
        debounce((value) => {
            setSearchValue(value);
            setPage(1);
            fetch_barcodeScan(value, 1);
        }, 500)
    ).current;

    // ⛔ This is your original code — fully included
    const handleSubmit = async () => {
        try {
            const pid = barcode || productName;

            if (!pid && !file) {
                showToast('error', 'Please provide a Product ID or upload a file.');
                return;
            }

            const formData = new FormData();
            formData.append('pid', pid);
            if (file) formData.append('file', file);

            const res = await ScanBarcode(formData);

            if (res) {
                showToast('success', 'Product added successfully.');

                const modalEl = document.getElementById('uploadImgModal1');
                if (modalEl) {
                    const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
                    modal.hide();
                    window.dispatchEvent(new CustomEvent('reset-upload-scan'));
                    modalEl.addEventListener("hidden.bs.modal", () => modal.dispose(), { once: true });
                }

                setPage(1);
                fetch_barcodeScan(searchValue, 1);

                setBarcode("");
                setProductName("");
                setFile(null);
            }
        } catch (error: any) {
            const message = error?.response?.data?.message || "Something went wrong.";
            showToast("error", message);
        }
    };

    const handleViewReport = (report) => navigate(`/barcodes/${report.id}`);

    const handleDelete = async () => {
        if (!selectedId) return;
        
        try {
            const res = await deleteBarcode(selectedId);
            if (res.status === 200) {
                setList(prev => prev.filter(item => item.id !== selectedId));
                showToast("success", "Deleted successfully.");
                setSelectedId(null);
            }
        } catch {
            showToast("error", "Delete failed.");
        }
    };

    const openDeleteModal = (id: number) => {
        setSelectedId(id);
        const modalEl = document.getElementById('deleteModal');
        if (modalEl) {
            const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
            modal.show();
        }
    };

    return (
        <div className="scans">
            <div className="sticky-top bg-white" style={{ zIndex: "0" }}>
              <PageHeader handleSearch={handleSearch} />
            </div>
            

            <UploadOrScan
                handleFileUpload={handleFileUpload}
                setBarcode={setBarcode}
                barcode={barcode}
                setProductName={setProductName}
                handleSubmit={handleSubmit}
            />

            <div className="row">
                {list.map((scan) => (
                    <div className="col-md-6 col-xl-4 d-flex" key={scan.id}>
                        <ScanCard
                            scan={scan}
                            handleViewReport={handleViewReport}
                            openDeleteModal={openDeleteModal}
                        />
                    </div>
                ))}
                            </div>
                {hasMore ? (
                    <div ref={loaderRef} className="text-center py-4">
                        <span>Loading more...</span>
                    </div>
                ) : (
                    <div className="text-center py-4">
                        <span>No more scan products to load</span>
                    </div>
                )}


            <DeleteModal onDelete={handleDelete} />
        </div>
    );
};

export default BarcodeManagement;
