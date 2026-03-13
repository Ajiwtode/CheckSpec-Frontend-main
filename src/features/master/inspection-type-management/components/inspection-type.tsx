import { useEffect, useState } from "react";
import { showToast } from "../../../../utils/toastr/ToastNotification";
import { Modal } from "bootstrap";
import Pagination from "../../../../components/pagination/pagination";
import type { SelectChangeEvent } from "@mui/material";
import styles from "../../../../assets/styles/table.module.scss";
import { InspectionTypeService } from "../services/inspectionTypeService";
import { Search } from "@mui/icons-material";
import { toTitleCase } from "../../../../components/helper/titleCase";

export const InspectionTypePage = () => {
  const [inspectionTypes, setRoles] = useState<any[]>([]);
  const [page, setPage] = useState(0); // zero-based index for API

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);
  // const [totalPages, setTotalPages] = useState(1);

  const [created_by, setLoginUser] = useState("");

  const [newRole, setNewInspectionType] = useState({
    name: "",
    icon: null as File | null, // file upload (image picker)
    description: "", // optional text
    is_active: true,
  });

  // const [showEditModal, setShowEditModal] = useState(false)
  const [selectedInspectionType, setSelectedInspectionType] =
    useState<any>(null);

  const [deleteInspectionTypeId, setDeletedInspectionTypeId] = useState<
    string | null
  >(null);

  const [isViewMode, setIsViewMode] = useState(false);

  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const [updateAttempted, setUpdateAttempted] = useState(false);

  const [search, setSearch] = useState("");

  // ✅ For View
  const openModalCommon = async (inspectionTypeId: string) => {
    try {
      const response = await InspectionTypeService.getInspectionTypeById(
        inspectionTypeId
      );

      if (response?.data) {
        setSelectedInspectionType(response.data);
        // setShowEditModal(true)

        // ⬇ programmatically show modal after it's in DOM
        const modalEl = document.getElementById("editRoleModal");
        if (modalEl) {
          const modal = new Modal(modalEl);
          modal.show();
        }
      } else {
        showToast(
          "error",
          response?.message || "Failed to fetch Inspection Type details"
        );
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Fetch Inspection Type details failed";
      showToast("error", errorMsg);
    }
  };

  const openViewModal = (inspectionTypeId: string) => {
    setIsViewMode(true);
    openModalCommon(inspectionTypeId);
  };

  const openDeleteModal = (inspectionTypeId: string) => {
    setDeletedInspectionTypeId(inspectionTypeId);

    const modalEl = document.getElementById("deleteModal");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  };

  const openAddModal = () => {
    const modalEl = document.getElementById("addRoleModal");
    if (modalEl) {
      const modal = Modal.getOrCreateInstance(modalEl);
      modal.show();
    }
  };

  // ✅ Fetch Roles
  const fetchInspectionTypes = async (
    pageNum: number = page,
    pageSize: number = rowsPerPage,
    searchParam: string = search
  ) => {
    try {
      const response = await InspectionTypeService.getInspectiontypes({
        page: searchParam?undefined:pageNum + 1, // if API is 1-based
        page_size: searchParam?undefined:pageSize,
        search: searchParam,
      });

      if (response?.data) {
        setRoles(response?.data?.results);
        setTotalRecords(response.data?.count || response.total || 0);
        // setTotalPages(response.total_pages || Math.ceil((response.count || 0) / pageSize));
      } else {
        showToast(
          "error",
          response?.message || "Failed to fetch Inspection Types"
        );
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch Inspection Types";
      console.error("❌ Fetch error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0); // reset to first page when changing rows per page
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchInspectionTypes(page, rowsPerPage, search);
    }, 500); // debounce for smoother search

    const userDetail = localStorage.getItem("userDetail");
    if (userDetail) {
      const parsed = JSON.parse(userDetail);
      if (parsed?.id) setLoginUser(parsed.id);
    }

    return () => clearTimeout(delayDebounce);
  }, [page, rowsPerPage, search]);

  // ✅ Add Inspection Type
  const handleAddRole = async () => {
    setAttemptedSubmit(true);

    if (!newRole.name.trim()) {
      showToast("error", "Inspection Type Name is required");
      return;
    }

    if (!newRole.icon) {
      showToast("error", "Icon is required");
      return;
    }

    try {
      // Prepare FormData for file upload
      const formData = new FormData();
      formData.append("name", newRole.name.trim());
      formData.append("is_active", newRole.is_active.toString());
      formData.append("icon", newRole.icon);
      if (newRole.description) {
        formData.append("description", newRole.description);
      }

      const response = await InspectionTypeService.addInspecionType(formData);

      if (response?.data) {
        showToast(
          "success",
          response?.message || "Inspection Type added successfully"
        );
        setNewInspectionType({
          name: "",
          icon: null,
          description: "",
          is_active: true,
        });
        setAttemptedSubmit(false);
        fetchInspectionTypes(page);

        const modalEl = document.getElementById("addRoleModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
          modalEl.addEventListener("hidden.bs.modal", () => modal.dispose(), {
            once: true,
          });
        }
      } else {
        showToast(
          "error",
          response?.message || "Failed to add inspection type"
        );
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Add inspection type failed";
      console.error("❌ Add error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  // ✅ Delete Inspection Type
  const handleDelete = async () => {
    if (!deleteInspectionTypeId) return;
    try {
      const response = await InspectionTypeService.deleteInspectionType(
        deleteInspectionTypeId
      );

      if (response?.data) {
        showToast(
          "success",
          response?.message || "Inspection Type deleted successfully"
        );
        fetchInspectionTypes(page);

        const modalEl = document.getElementById("deleteModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
        }

        setDeletedInspectionTypeId(null);
      } else {
        showToast(
          "error",
          response?.message || "Failed to delete Inspection Type"
        );
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Delete Inspection Type failed";
      console.error("❌ Delete error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  const openEditModal = async (inspectionTypeId: string) => {
    try {
      const response = await InspectionTypeService.getInspectionTypeById(
        inspectionTypeId
      );

      if (response?.data) {
        setSelectedInspectionType(response.data);
        setIsViewMode(false);

        // open Bootstrap modal
        const modalEl = document.getElementById("editRoleModal");
        if (modalEl) {
          const modal = new Modal(modalEl);
          modal.show();
        }
      } else {
        showToast(
          "error",
          response?.message || "Failed to fetch Inpsection Type details"
        );
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Fetch Inspection Type details failed";
      console.error("❌ Inspection Type details error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  // ✅ Updated handleUpdate with file + validation
  const handleUpdate = async () => {
    setUpdateAttempted(true);

    if (!selectedInspectionType?.name?.trim()) {
      showToast("error", "Inspection Type Name is required");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", selectedInspectionType.name.trim());
      formData.append("is_active", selectedInspectionType.is_active.toString());
      if (selectedInspectionType.description) {
        formData.append("description", selectedInspectionType.description);
      }
      // append icon only if updated
      if (selectedInspectionType.icon instanceof File) {
        formData.append("icon", selectedInspectionType.icon);
      }

      const response = await InspectionTypeService.updateInspecionType(
        selectedInspectionType.id,
        formData
      );

      if (response?.data) {
        showToast(
          "success",
          response?.message || "Inspection Type updated successfully"
        );
        setUpdateAttempted(false);
        fetchInspectionTypes(page);

        const modalEl = document.getElementById("editRoleModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
        }
      } else {
        showToast(
          "error",
          response?.message || "Failed to update inspection type"
        );
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Update inspection type failed";
      console.error("❌ Update error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  return (
    <>
      <div className="my-profile">
        <div className="page-head d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <p className="page-title">Inspection Type Management</p>
          <div className="d-flex gap-4">
            {/* Search Bar */}
            <div
              className="input-group search overflow-hidden"
              id="menu-search-inspec-type"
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

            <button
              className="btn btn-primary gap-2 d-flex align-items-center text-nowrap"
              id="menu-add-inspec-type"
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
                  fillRule="evenodd"
                  d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="btn-text">Add New Inspection Type</span>
            </button>
          </div>
        </div>

        <div className={`table-responsive ${styles.customtTable}`}>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Inspection Type</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {inspectionTypes?.length > 0 ? (
                inspectionTypes?.map((inspectionType, index) => (
                  <tr key={index}>
                    <td>{toTitleCase(inspectionType?.name)}</td>
                    <td>
                      <span
                        className={
                          inspectionType?.is_active === true
                            ? "success"
                            : "alert"
                        }
                      >
                        {inspectionType?.is_active === true
                          ? "Active"
                          : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn p-0"
                          id="menu-view-inspec-type"
                          onClick={() => openViewModal(inspectionType?.id)}
                        >
                          {/* View icon */}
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
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M10 8C10 8.53043 9.78929 9.03914 9.41421 9.41421C9.03914 9.78929 8.53043 10 8 10C7.46957 10 6.96086 9.78929 6.58579 9.41421C6.21071 9.03914 6 8.53043 6 8C6 7.46957 6.21071 6.96086 6.58579 6.58579C6.96086 6.21071 7.46957 6 8 6C8.53043 6 9.03914 6.21071 9.41421 6.58579C9.78929 6.96086 10 7.46957 10 8Z"
                              stroke="#181D27"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>

                        <button
                          className="btn p-0"
                          id="menu-edit-inspec-type"
                          onClick={() => openEditModal(inspectionType?.id)}
                        >
                          {/* Edit icon */}
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            width="16"
                            height="16"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                            />
                          </svg>
                        </button>

                        <button
                          className="btn p-0"
                          id="menu-delete-inspec-type"
                          onClick={() => openDeleteModal(inspectionType?.id)}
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
                  <td colSpan={8} className="text-center">
                    No inspection types found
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

      {/* View/Edit Modal */}
      <div
        className="modal fade"
        id="editRoleModal"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {isViewMode ? "View Inspection Type" : "Edit Inspection Type"}
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              {/* Inspection Type Name */}
              <div className="mb-3">
                <label className="form-label">
                  Inspection Type Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className={`form-control ${
                    !selectedInspectionType?.name && updateAttempted
                      ? "is-invalid"
                      : ""
                  }`}
                  value={selectedInspectionType?.name || ""}
                  readOnly={isViewMode}
                  onChange={(e) =>
                    setSelectedInspectionType({
                      ...selectedInspectionType,
                      name: e.target.value,
                    })
                  }
                />
                {!selectedInspectionType?.name && updateAttempted && (
                  <div className="invalid-feedback">
                    Inspection Type Name is required.
                  </div>
                )}
              </div>

              {/* Icon Upload + Preview */}
              <div className="mb-3">
                <label className="form-label">
                  Icon{" "}
                  {isViewMode ? "" : <span className="text-danger">*</span>}
                </label>
                {!isViewMode && (
                  <input
                    type="file"
                    accept="image/*"
                    className={`form-control ${
                      !selectedInspectionType?.icon && updateAttempted
                        ? "is-invalid"
                        : ""
                    }`}
                    onChange={(e) =>
                      setSelectedInspectionType({
                        ...selectedInspectionType,
                        icon: e.target.files?.[0] || null,
                      })
                    }
                  />
                )}
                {/* Show preview whether in view or edit */}
                {selectedInspectionType?.icon && (
                  <div className="mt-2">
                    <img
                      src={
                        selectedInspectionType.icon instanceof File
                          ? URL.createObjectURL(selectedInspectionType.icon)
                          : selectedInspectionType.icon?.replace(
                              "https://sdeiaiml.com/",
                              "https://sdeiaiml.com:9119/"
                            )
                      }
                      alt="Icon Preview"
                      style={{ maxHeight: "60px" }}
                    />
                  </div>
                )}
                {!selectedInspectionType?.icon &&
                  updateAttempted &&
                  !isViewMode && (
                    <div className="invalid-feedback">Icon is required.</div>
                  )}
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows={3}
                  readOnly={isViewMode}
                  value={selectedInspectionType?.description || ""}
                  onChange={(e) =>
                    setSelectedInspectionType({
                      ...selectedInspectionType,
                      description: e.target.value,
                    })
                  }
                />
              </div>

              {/* Status */}
              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  disabled={isViewMode}
                  value={
                    selectedInspectionType?.is_active ? "active" : "inactive"
                  }
                  onChange={(e) =>
                    setSelectedInspectionType({
                      ...selectedInspectionType,
                      is_active: e.target.value === "active",
                    })
                  }
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              {!isViewMode && (
                <button className="btn btn-primary" onClick={handleUpdate}>
                  Save
                </button>
              )}
            </div>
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

      {/* Add Inspection Type Modal */}
      <div
        className="modal fade"
        id="addRoleModal"
        tabIndex={-1}
        aria-labelledby="addRoleLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="addRoleLabel">
                Add New Inspection Type
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              {/* Inspection Type Name */}
              <div className="mb-3">
                <label className="form-label">
                  Inspection Type Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className={`form-control ${
                    !newRole.name && attemptedSubmit ? "is-invalid" : ""
                  }`}
                  value={newRole.name}
                  onChange={(e) =>
                    setNewInspectionType({ ...newRole, name: e.target.value })
                  }
                />
                {!newRole.name && attemptedSubmit && (
                  <div className="invalid-feedback">
                    Inspection Type Name is required.
                  </div>
                )}
              </div>

              {/* Icon Upload */}
              <div className="mb-3">
                <label className="form-label">
                  Icon <span className="text-danger">*</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className={`form-control ${
                    !newRole.icon && attemptedSubmit ? "is-invalid" : ""
                  }`}
                  onChange={(e) =>
                    setNewInspectionType({
                      ...newRole,
                      icon: e.target.files?.[0] || null,
                    })
                  }
                />
                {!newRole.icon && attemptedSubmit && (
                  <div className="invalid-feedback">Icon is required.</div>
                )}
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={newRole.description || ""}
                  onChange={(e) =>
                    setNewInspectionType({
                      ...newRole,
                      description: e.target.value,
                    })
                  }
                />
              </div>

              {/* Status */}
              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={newRole.is_active ? "active" : "inactive"}
                  onChange={(e) =>
                    setNewInspectionType({
                      ...newRole,
                      is_active: e.target.value === "active",
                    })
                  }
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="modal-footer">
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
                onClick={handleAddRole}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
