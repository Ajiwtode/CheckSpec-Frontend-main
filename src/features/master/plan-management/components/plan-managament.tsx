import styles from "../../../../assets/styles/table.module.scss";
import { useEffect, useRef, useState } from "react";
import type { SelectChangeEvent } from "@mui/material";
import { showToast } from "../../../../utils/toastr/ToastNotification";
import Pagination from "../../../../components/pagination/pagination";
import { PlanService } from "../services/planAPIs";
import { Modal } from "bootstrap";
import { toTitleCase } from "../../../../components/helper/titleCase";

export const PlanManagement = () => {
  const startDateRef = useRef<HTMLInputElement>(null);
  const endDateRef = useRef<HTMLInputElement>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [page, setPage] = useState(0); // zero-based index
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [totalRecords, setTotalRecords] = useState(0);

  const [plans, setPlans] = useState([]);

  const [deleteId, setDeletedPlanId] = useState<string | null>(null);

  const [isViewMode, setIsViewMode] = useState(false);

  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    duration: "",
    price: "",
    license: 0,
    barcodeLimit: "",
    planType: "",
    defectLimit: "",
    tokenLimit: "",
    description: "",
    status: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "planType") {
      if (value === "individual") {
        setFormData({ ...formData, planType: value, license: 0 });
      } else {
        setFormData({ ...formData, planType: value, license: 0 }); // reset license for enterprise
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }

    setErrors({ ...errors, [name]: "" }); // clear error for that field
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Plan Name is required";
    if (!formData.duration) newErrors.duration = "Plan Duration is required";
    if (!formData.planType) newErrors.planType = "Plan Type is required";

    // License validation
    if (formData.planType === "individual") {
      if (formData.license !== 0) {
        newErrors.license = "License must be 0 for individual plans";
      }
    } else if (formData.planType === "enterprise") {
      if (!formData.license || isNaN(Number(formData.license))) {
        newErrors.license = "Enter a valid license count";
      } else if (Number(formData.license) <= 0) {
        newErrors.license = "License count must be greater than 0";
      } else if (Number(formData.license) > 20) {
        newErrors.license = "License count cannot exceed 20";
      }
    }

    if (!formData.price || isNaN(Number(formData.price)))
      newErrors.price = "Enter valid numeric price";
    if (!formData.barcodeLimit || isNaN(Number(formData.barcodeLimit)))
      newErrors.barcodeLimit = "Enter valid number";
    if (!formData.defectLimit || isNaN(Number(formData.defectLimit)))
      newErrors.defectLimit = "Enter valid number";
    if (!formData.tokenLimit || isNaN(Number(formData.tokenLimit)))
      newErrors.tokenLimit = "Enter valid number";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: formData.name,
      interval: formData.duration,
      plan_type: formData.planType,
      license: Number(formData.license),
      price: Number(formData.price),
      scan_limit: Number(formData.barcodeLimit),
      defect_limit: Number(formData.defectLimit),
      token_limit: Number(formData.tokenLimit),
      description: formData.description,
      is_active: formData.status,
    };
    // return

    try {
      const response = await PlanService.addPlan(payload);
      if (response?.data) {
        showToast("success", "Plan added successfully");
        getAllPlans();
        const modalEl = document.getElementById("addPlanModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();

          // Reset form data after it finishes closing
          modalEl.addEventListener(
            "hidden.bs.modal",
            () => {
              modal.dispose();
              setFormData({
                name: "",
                duration: "",
                price: "",
                license: 0,
                barcodeLimit: "",
                planType: "",
                defectLimit: "",
                tokenLimit: "",
                description: "",
                status: "",
              });
            },
            { once: true }
          );
        }
      }
    } catch (err: any) {
      showToast("error", err.response?.data?.message || "Failed to add plan");
    }
  };

  const getPlanById = async (planId: string) => {
    try {
      const response = await PlanService.getPlanById(planId);
      if (response?.data) {
        const plan = response.data;
        setSelectedPlan(plan);

        setFormData({
          name: plan.name || "",
          duration: plan.interval || "",
          planType: plan.plan_type || "",
          license: Number(plan.license) || 0,
          price: plan.price?.toString() || "",
          barcodeLimit: plan.scan_limit?.toString() || "",
          defectLimit: plan.defect_limit?.toString() || "",
          tokenLimit: plan.token_limit?.toString() || "",
          description: plan.description || "",
          status: plan.is_active ? "true" : "false",
        });

        const modalEl = document.getElementById("editPlanModal");
        if (modalEl) {
          const modal = new Modal(modalEl);
          modal.show();
        }
      } else {
        showToast("error", "Failed to fetch plan details");
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Fetch plan details failed";
      showToast("error", errorMsg);
    }
  };

  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: formData.name,
      interval: formData.duration,
      plan_type: formData.planType,
      license: Number(formData.license),
      price: Number(formData.price),
      scan_limit: Number(formData.barcodeLimit),
      defect_limit: Number(formData.defectLimit),
      token_limit: Number(formData.tokenLimit),
      description: formData.description,
      is_active: formData.status,
    };

    try {
      const response = await PlanService.updatePlan(selectedPlan.id, payload);
      if (response?.data) {
        showToast("success", "Plan updated successfully");
        getAllPlans();

        const modalEl = document.getElementById("editPlanModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
          modalEl.addEventListener(
            "hidden.bs.modal",
            () => {
              modal.dispose();
              setFormData({
                name: "",
                duration: "",
                price: "",
                license: 0,
                barcodeLimit: "",
                defectLimit: "",
                planType: "",
                tokenLimit: "",
                description: "",
                status: "",
              });
            },
            { once: true }
          );
        }
      }
    } catch (err: any) {
      showToast(
        "error",
        err.response?.data?.message || "Failed to update plan"
      );
    }
  };

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0); // reset to first page when changing rows per page
  };

  const getAllPlans = async (
    pageNum: number = page,
    pageSize: number = rowsPerPage,
    searchParam: string = search
  ) => {
    try {
      const response = await PlanService.getPlans({
        page: searchParam?undefined:pageNum + 1, // if API is 1-based
        page_size: searchParam?undefined:pageSize,
        search: searchParam,
      });

      if (response?.data) {
        setPlans(response?.data?.results);
        setTotalRecords(response?.data?.count || 0);
      } else {
        showToast("error", response?.message || "Failed to fetch templates");
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch templates";
      console.error("❌ Fetch error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  // ✅ Delete Plan
  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const response = await PlanService.deletePlan(deleteId);

      if (response?.data) {
        showToast("success", response?.message || "Role deleted successfully");
        getAllPlans(page);

        const modalEl = document.getElementById("deleteModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
        }
        setDeletedPlanId(null);
      } else {
        showToast("error", response?.message || "Failed to delete role");
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message || error.message || "Delete role failed";
      console.error("❌ Delete error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  // Fetch templates on mount
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      getAllPlans(page, rowsPerPage, search);
    }, 500); // wait 500ms after user stops typing

    return () => clearTimeout(delayDebounce);
  }, [page, rowsPerPage, search]);

  const handleStartIconClick = () => {
    const input = startDateRef.current;
    if (input) {
      if (typeof input.showPicker === "function") {
        input.showPicker();
      } else {
        input.focus();
      }
    }
  };

  const handleEndIconClick = () => {
    const input = endDateRef.current;
    if (input) {
      if (typeof input.showPicker === "function") {
        input.showPicker();
      } else {
        input.focus();
      }
    }
  };

  const initialFormData = {
    name: "",
    duration: "",
    price: "",
    license: 0,
    barcodeLimit: "",
    planType: "",
    defectLimit: "",
    tokenLimit: "",
    description: "",
    status: "",
  };

  const openViewModal = (planId: string) => {
    setIsViewMode(true);
    getPlanById(planId);
    setErrors({});
  };

  const openEditModal = (planId: string) => {
    setIsViewMode(false);
    getPlanById(planId);
    setErrors({});
  };

  const openAddModal = () => {
    setFormData(initialFormData); // 👈 clear old data
    setErrors({}); // also clear old validation errors if any

    const modalEl = document.getElementById("addPlanModal");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  };

  const openDeleteModal = (planId: string) => {
    setDeletedPlanId(planId);
    const modalEl = document.getElementById("deleteModal");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  };

  return (
    <>
      <div className="my-profile">
        <div className="page-head d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <p className="page-title">Plan Management</p>
          <div className="d-flex gap-3">
            {/* Search Bar */}
            <div
              className="input-group overflow-hidden"
              id="menu-search-subscri-plan"
            >
              <input
                type="text"
                className="form-control border-0 p-0"
                placeholder="Search"
                aria-label="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <span className="input-group-text bg-transparent border-0 p-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  width="15"
                  height="15"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                  />
                </svg>
              </span>
            </div>
            {/* <button
              className='btn d-flex align-items-center gap-2'
              data-bs-toggle='modal'
              data-bs-target='#filterModal'
            >
              <svg
                width='18'
                height='12'
                viewBox='0 0 18 12'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M4 6H14M1.5 1H16.5M6.5 11H11.5'
                  stroke='#475467'
                  stroke-width='1.5'
                  stroke-linecap='round'
                  stroke-linejoin='round'
                />
              </svg>
              Filter
            </button> */}
            <button
              className="btn btn-primary gap-2 d-flex align-items-center text-nowrap"
              id="menu-add-subscri-plan"
              onClick={openAddModal}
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
                  fill-rule="evenodd"
                  d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                  clip-rule="evenodd"
                />
              </svg>
              <span className="btn-text">Add New Plan</span>
            </button>
          </div>
        </div>

        <div className={`table-responsive ${styles.customtTable}`}>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Plan Name</th>
                <th scope="col">Plan Duration</th>
                <th scope="col">Type</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {plans.length > 0 ? (
                plans.map((plan: any) => (
                  <tr>
                    <td>{toTitleCase(plan?.name)}</td>
                    <td>{plan?.interval}</td>
                    <td>
                      <span className={plan?.is_active ? "success" : "alert"}>
                        {plan?.is_active === true ? "Active" : "InActive"}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn p-0"
                          id="menu-view-subscri-plan"
                          onClick={() => openViewModal(plan.id)}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M1.35738 8.21467C1.31137 8.07639 1.31137 7.92694 1.35738 7.78867C2.28205 5.00667 4.90672 3 8.00005 3C11.092 3 13.7154 5.00467 14.642 7.78533C14.6887 7.92333 14.6887 8.07267 14.642 8.21133C13.718 10.9933 11.0934 13 8.00005 13C4.90805 13 2.28405 10.9953 1.35738 8.21467Z"
                              stroke="#181D27"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M10 8C10 8.53043 9.78929 9.03914 9.41421 9.41421C9.03914 9.78929 8.53043 10 8 10C7.46957 10 6.96086 9.78929 6.58579 9.41421C6.21071 9.03914 6 8.53043 6 8C6 7.46957 6.21071 6.96086 6.58579 6.58579C6.96086 6.21071 7.46957 6 8 6C8.53043 6 9.03914 6.21071 9.41421 6.58579C9.78929 6.96086 10 7.46957 10 8Z"
                              stroke="#181D27"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </button>
                        <button
                          className="btn p-0"
                          id="menu-edit-subscri-plan"
                          onClick={() => openEditModal(plan.id)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            width="16"
                            height="16"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                            />
                          </svg>
                        </button>
                        <button
                          className="btn p-0"
                          id="menu-delete-subscri-plan"
                          onClick={() => openDeleteModal(plan?.id)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            width="16"
                            height="16"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center">
                    No plans found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="pagination-block">
            {
              <Pagination
                count={totalRecords}
                rowsPerPage={rowsPerPage}
                page={page}
                onChangePage={handleChangePage}
                onRowsPerPageChange={handleRowsPerPageChange}
              />
            }
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <div
        className="modal fade"
        id="deleteModal"
        tabIndex={-1}
        aria-labelledby="deleteLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered delete-modal">
          <div className="modal-content">
            <div className="modal-header">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="delete-img mx-auto">
                <svg
                  width="42"
                  height="42"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="#565C66"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                  />
                </svg>
              </div>
              <div className="text-center">
                <p className="m-0">
                  Do you really want to delete this record ? <br /> This process
                  cannot be undone.
                </p>
              </div>
            </div>
            <div className="modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      <div
        className="modal fade"
        id="filterModal"
        tabIndex={-1}
        aria-labelledby="filterLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered delete-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title fs-5" id="exampleModalLabel">
                Filter
              </h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="mb-3 d-flex flex-column">
                <label htmlFor="role" className="form-label">
                  Inspector
                </label>
                <select className="form-control">
                  <option value="">Select Inspecter</option>
                </select>
              </div>
              <div className="mb-3 d-flex flex-column">
                <label htmlFor="role" className="form-label">
                  Status
                </label>
                <select className="form-control">
                  <option value="">Select Status</option>
                </select>
              </div>
              <div className="row">
                <div className="col-12 col-md-6 mb-md-0">
                  <div>
                    <label className="form-label">Start Date</label>
                    <div className="position-relative">
                      <input
                        type="date"
                        className="form-control pe-5"
                        id="startDate"
                        name="startDate"
                        ref={startDateRef}
                      />
                      <span
                        className="h-5 w-5 text-gray-500 position-absolute top-50 end-0 translate-middle-y me-3 cursor-pointer"
                        onClick={handleStartIconClick}
                      >
                        <svg
                          width="20"
                          height="20"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="#565C66"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>

                {/* End Date */}
                <div className="col-12 col-md-6 mb-md-0">
                  <div>
                    <label className="form-label">End Date</label>
                    <div className="position-relative">
                      <input
                        type="date"
                        className="form-control pe-5"
                        id="endDate"
                        name="endDate"
                        ref={endDateRef}
                      />
                      <span
                        className="h-5 w-5 text-gray-500 position-absolute top-50 end-0 translate-middle-y me-3 cursor-pointer"
                        onClick={handleEndIconClick}
                      >
                        <svg
                          width="20"
                          height="20"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="#565C66"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Clear filter
              </button>
              <button
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
              >
                Apply filter
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Plan Modal */}
      <form onSubmit={handleSubmit}>
        <div
          className="modal fade"
          id="addPlanModal"
          tabIndex={-1}
          aria-labelledby="addplanLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered addplan-modal">
            <div className="modal-content">
              <div className="modal-header">
                <h4 className="modal-title fs-5" id="exampleModalLabel">
                  Add subscription plan
                </h4>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <div>
                  <div className="mb-3 d-flex flex-column">
                    <label className="form-label">Plan Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter plan name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <small className="text-danger">{errors.name}</small>
                    )}
                  </div>

                  <div className="mb-3 d-flex flex-column">
                    <label htmlFor="role" className="form-label">
                      Plan Type
                    </label>
                    <select
                      className="form-control"
                      name="planType"
                      value={formData.planType}
                      onChange={handleChange}
                    >
                      <option value="">Select plan Type</option>
                      <option value="individual">Individual</option>
                      <option value="enterprise">Enterprise</option>
                    </select>
                    {errors.planType && (
                      <small className="text-danger">{errors.planType}</small>
                    )}
                  </div>

                  {/* License count should only appear if planType is selected */}
                  {formData.planType && (
                    <div className="mb-3 d-flex flex-column">
                      <label htmlFor="license" className="form-label">
                        License Count
                      </label>
                      <div className="input-group price-input overflow-hidden">
                        <input
                          type="number"
                          min={0}
                          max={20}
                          className="form-control border-0 p-0"
                          name="license"
                          value={formData.license}
                          onChange={handleChange}
                          disabled={formData.planType === "individual"} // disable for individual
                        />
                        <span className="input-group-text bg-transparent border-0 p-0">
                          {/* Your SVG */}
                        </span>
                      </div>
                      {errors.license && (
                        <small className="text-danger">{errors.license}</small>
                      )}
                    </div>
                  )}

                  <div className="mb-3 d-flex flex-column">
                    <label htmlFor="role" className="form-label">
                      Plan Duration
                    </label>
                    <select
                      className="form-control"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                    >
                      <option value="">Select plan duration</option>
                      <option value="month">1 Month</option>
                      <option value="quarter">3 Months</option>
                      <option value="year">12 Months</option>
                    </select>
                    {errors.duration && (
                      <small className="text-danger">{errors.duration}</small>
                    )}
                  </div>

                  <div className="mb-3 d-flex flex-column">
                    <label htmlFor="role" className="form-label">
                      Plan Price
                    </label>
                    <div className="input-group price-input overflow-hidden">
                      <input
                        type="text"
                        className="form-control border-0 p-0"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                      />
                      <span className="input-group-text bg-transparent border-0 p-0">
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 9 15"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M4.128 0.599999H5.152V14.2H4.128V0.599999ZM2.448 9.928C2.512 10.2267 2.63467 10.4987 2.816 10.744C3.008 10.9787 3.25867 11.1653 3.568 11.304C3.888 11.4427 4.26667 11.512 4.704 11.512C5.376 11.512 5.87733 11.3573 6.208 11.048C6.53867 10.728 6.704 10.3547 6.704 9.928C6.704 9.576 6.59733 9.28267 6.384 9.048C6.18133 8.81333 5.89333 8.616 5.52 8.456C5.14667 8.28533 4.72 8.12533 4.24 7.976C3.80267 7.848 3.38133 7.71467 2.976 7.576C2.57067 7.42667 2.20267 7.24533 1.872 7.032C1.552 6.808 1.296 6.52533 1.104 6.184C0.912 5.832 0.821333 5.39467 0.832 4.872C0.832 4.18933 0.992 3.61333 1.312 3.144C1.632 2.664 2.08 2.30133 2.656 2.056C3.232 1.81067 3.89333 1.688 4.64 1.688C5.26933 1.688 5.83467 1.77867 6.336 1.96C6.848 2.13067 7.28 2.38667 7.632 2.728C7.984 3.05867 8.24533 3.46933 8.416 3.96L6.672 4.536C6.608 4.30133 6.48 4.09333 6.288 3.912C6.096 3.72 5.856 3.57067 5.568 3.464C5.29067 3.35733 4.98667 3.29867 4.656 3.288C4.29333 3.27733 3.968 3.33067 3.68 3.448C3.40267 3.56533 3.17867 3.736 3.008 3.96C2.83733 4.17333 2.752 4.424 2.752 4.712C2.752 5.04267 2.848 5.304 3.04 5.496C3.232 5.67733 3.48267 5.832 3.792 5.96C4.112 6.07733 4.464 6.2 4.848 6.328C5.296 6.456 5.73867 6.60533 6.176 6.776C6.624 6.936 7.02933 7.144 7.392 7.4C7.76533 7.64533 8.064 7.96 8.288 8.344C8.512 8.728 8.624 9.208 8.624 9.784C8.624 10.4027 8.48 10.9627 8.192 11.464C7.91467 11.9653 7.488 12.3653 6.912 12.664C6.336 12.9627 5.62133 13.112 4.768 13.112C4.07467 13.112 3.44 13.0107 2.864 12.808C2.29867 12.5947 1.824 12.296 1.44 11.912C1.06667 11.5173 0.821333 11.0533 0.704 10.52L2.448 9.928Z"
                            fill="#181D27"
                            fill-opacity="0.5"
                          />
                        </svg>
                      </span>
                    </div>
                    {errors.price && (
                      <small className="text-danger">{errors.price}</small>
                    )}
                  </div>
                  <div className="row">
                    <div className="col-md-4">
                      {/* Barcode Limit */}
                      <div className="mb-3 d-flex flex-column">
                        <label className="form-label">Barcode Limit</label>
                        <input
                          type="text"
                          name="barcodeLimit"
                          value={formData.barcodeLimit}
                          onChange={handleChange}
                        />
                        {errors.barcodeLimit && (
                          <small className="text-danger">
                            {errors.barcodeLimit}
                          </small>
                        )}
                      </div>
                    </div>

                    {/* Defect Limit */}
                    <div className="col-md-4">
                      <div className="mb-3 d-flex flex-column">
                        <label className="form-label">Defect Limit</label>
                        <input
                          type="text"
                          name="defectLimit"
                          value={formData.defectLimit}
                          onChange={handleChange}
                        />
                        {errors.defectLimit && (
                          <small className="text-danger">
                            {errors.defectLimit}
                          </small>
                        )}
                      </div>
                    </div>

                    {/* Token Limit */}
                    <div className="col-md-4">
                      <div className="mb-3 d-flex flex-column">
                        <label className="form-label">Token Limit</label>
                        <input
                          type="text"
                          name="tokenLimit"
                          value={formData.tokenLimit}
                          onChange={handleChange}
                        />
                        {errors.tokenLimit && (
                          <small className="text-danger">
                            {errors.tokenLimit}
                          </small>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Description</label>
                  <input
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter description"
                  />
                </div>
                <div className="mb-3 d-flex flex-column">
                  <label htmlFor="role" className="form-label">
                    Select Status
                  </label>
                  <select
                    className="form-control"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select status</option>
                    <option value="true">Active</option>
                    <option value="false">InActive</option>
                  </select>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button type="submit" className="btn btn-primary">
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Edit Plan Modal */}
      <form onSubmit={handleUpdateSubmit}>
        <div
          className="modal fade"
          id="editPlanModal"
          tabIndex={-1}
          aria-labelledby="addplanLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered addplan-modal">
            <div className="modal-content">
              <div className="modal-header">
                <h4 className="modal-title fs-5" id="exampleModalLabel">
                  {isViewMode
                    ? "View subscription plan"
                    : "Edit subscription plan"}
                </h4>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <div>
                  <div className="mb-3 d-flex flex-column">
                    <label className="form-label">Plan Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter plan name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <small className="text-danger">{errors.name}</small>
                    )}
                  </div>

                  <div className="mb-3 d-flex flex-column">
                    <label htmlFor="role" className="form-label">
                      Plan Type
                    </label>
                    <select
                      className="form-control"
                      name="planType"
                      value={formData.planType}
                      onChange={handleChange}
                    >
                      <option value="">Select plan Type</option>
                      <option value="individual">Individual</option>
                      <option value="enterprise">Enterprise</option>
                    </select>
                    {errors.planType && (
                      <small className="text-danger">{errors.planType}</small>
                    )}
                  </div>

                  {/* License count should only appear if planType is selected */}
                  {formData.planType && (
                    <div className="mb-3 d-flex flex-column">
                      <label htmlFor="license" className="form-label">
                        License Count
                      </label>
                      <div className="input-group price-input overflow-hidden">
                        <input
                          type="number"
                          min={0}
                          max={20}
                          className="form-control border-0 p-0"
                          name="license"
                          value={formData.license}
                          onChange={handleChange}
                          disabled={formData.planType === "individual"} // disable for individual
                        />
                        <span className="input-group-text bg-transparent border-0 p-0">
                          {/* Your SVG */}
                        </span>
                      </div>
                      {errors.license && (
                        <small className="text-danger">{errors.license}</small>
                      )}
                    </div>
                  )}

                  <div className="mb-3 d-flex flex-column">
                    <label htmlFor="role" className="form-label">
                      Plan Duration
                    </label>
                    <select
                      className="form-control"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                    >
                      <option value="">Select plan duration</option>
                      <option value="month">1 Month</option>
                      <option value="quarter">3 Months</option>
                      <option value="year">12 Months</option>
                    </select>
                    {errors.duration && (
                      <small className="text-danger">{errors.duration}</small>
                    )}
                  </div>

                  <div className="mb-3 d-flex flex-column">
                    <label htmlFor="role" className="form-label">
                      Plan Price
                    </label>
                    <div className="input-group price-input overflow-hidden">
                      <input
                        type="text"
                        className="form-control border-0 p-0"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                      />
                      <span className="input-group-text bg-transparent border-0 p-0">
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 9 15"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M4.128 0.599999H5.152V14.2H4.128V0.599999ZM2.448 9.928C2.512 10.2267 2.63467 10.4987 2.816 10.744C3.008 10.9787 3.25867 11.1653 3.568 11.304C3.888 11.4427 4.26667 11.512 4.704 11.512C5.376 11.512 5.87733 11.3573 6.208 11.048C6.53867 10.728 6.704 10.3547 6.704 9.928C6.704 9.576 6.59733 9.28267 6.384 9.048C6.18133 8.81333 5.89333 8.616 5.52 8.456C5.14667 8.28533 4.72 8.12533 4.24 7.976C3.80267 7.848 3.38133 7.71467 2.976 7.576C2.57067 7.42667 2.20267 7.24533 1.872 7.032C1.552 6.808 1.296 6.52533 1.104 6.184C0.912 5.832 0.821333 5.39467 0.832 4.872C0.832 4.18933 0.992 3.61333 1.312 3.144C1.632 2.664 2.08 2.30133 2.656 2.056C3.232 1.81067 3.89333 1.688 4.64 1.688C5.26933 1.688 5.83467 1.77867 6.336 1.96C6.848 2.13067 7.28 2.38667 7.632 2.728C7.984 3.05867 8.24533 3.46933 8.416 3.96L6.672 4.536C6.608 4.30133 6.48 4.09333 6.288 3.912C6.096 3.72 5.856 3.57067 5.568 3.464C5.29067 3.35733 4.98667 3.29867 4.656 3.288C4.29333 3.27733 3.968 3.33067 3.68 3.448C3.40267 3.56533 3.17867 3.736 3.008 3.96C2.83733 4.17333 2.752 4.424 2.752 4.712C2.752 5.04267 2.848 5.304 3.04 5.496C3.232 5.67733 3.48267 5.832 3.792 5.96C4.112 6.07733 4.464 6.2 4.848 6.328C5.296 6.456 5.73867 6.60533 6.176 6.776C6.624 6.936 7.02933 7.144 7.392 7.4C7.76533 7.64533 8.064 7.96 8.288 8.344C8.512 8.728 8.624 9.208 8.624 9.784C8.624 10.4027 8.48 10.9627 8.192 11.464C7.91467 11.9653 7.488 12.3653 6.912 12.664C6.336 12.9627 5.62133 13.112 4.768 13.112C4.07467 13.112 3.44 13.0107 2.864 12.808C2.29867 12.5947 1.824 12.296 1.44 11.912C1.06667 11.5173 0.821333 11.0533 0.704 10.52L2.448 9.928Z"
                            fill="#181D27"
                            fill-opacity="0.5"
                          />
                        </svg>
                      </span>
                    </div>
                    {errors.price && (
                      <small className="text-danger">{errors.price}</small>
                    )}
                  </div>
                  <div className="row">
                    <div className="col-md-4">
                      {/* Barcode Limit */}
                      <div className="mb-3 d-flex flex-column">
                        <label className="form-label">Barcode Limit</label>
                        <input
                          type="text"
                          name="barcodeLimit"
                          value={formData.barcodeLimit}
                          onChange={handleChange}
                        />
                        {errors.barcodeLimit && (
                          <small className="text-danger">
                            {errors.barcodeLimit}
                          </small>
                        )}
                      </div>
                    </div>

                    {/* Defect Limit */}
                    <div className="col-md-4">
                      <div className="mb-3 d-flex flex-column">
                        <label className="form-label">Defect Limit</label>
                        <input
                          type="text"
                          name="defectLimit"
                          value={formData.defectLimit}
                          onChange={handleChange}
                        />
                        {errors.defectLimit && (
                          <small className="text-danger">
                            {errors.defectLimit}
                          </small>
                        )}
                      </div>
                    </div>

                    {/* Token Limit */}
                    <div className="col-md-4">
                      <div className="mb-3 d-flex flex-column">
                        <label className="form-label">Token Limit</label>
                        <input
                          type="text"
                          name="tokenLimit"
                          value={formData.tokenLimit}
                          onChange={handleChange}
                        />
                        {errors.tokenLimit && (
                          <small className="text-danger">
                            {errors.tokenLimit}
                          </small>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Description</label>
                  <input
                    type="text"
                    name="description"
                    onChange={handleChange}
                    value={formData.description}
                    placeholder="Enter description"
                  />
                </div>
                <div className="mb-3 d-flex flex-column">
                  <label htmlFor="role" className="form-label">
                    Select Status
                  </label>
                  <select
                    className="form-control"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select status</option>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </select>
                  {errors.status && (
                    <small className="text-danger">{errors.status}</small>
                  )}
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>

                {!isViewMode && (
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};
