import { useEffect, useState } from "react";
import { RoleService } from "../services/roleApis";
import { showToast } from "../../../../utils/toastr/ToastNotification";
// import styles from '../../../../assets/styles/auth.module.scss'
import { Modal } from 'bootstrap'
import Pagination from '../../../../components/pagination/pagination'
import type { SelectChangeEvent } from '@mui/material'
import styles from '../../../../assets/styles/table.module.scss'
import Tippy from '@tippyjs/react'
import Dropdown from 'react-bootstrap/Dropdown'
import cardStyles from '../../../../assets/styles/card.module.scss'

export const RoleManagementPage = () => {
  const [roles, setRoles] = useState<any[]>([]);
  const [page, setPage] = useState(0); // zero-based index for API

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);
  // const [totalPages, setTotalPages] = useState(1);

  const [created_by, setLoginUser] = useState("");

  const [newRole, setNewRole] = useState({
    name: "",
    is_active: true, // <-- boolean
    created_by: "",
  });

  // const [showEditModal, setShowEditModal] = useState(false)
  const [selectedRole, setSelectedRole] = useState<any>(null);

  const [deleteRoleId, setDeleteRoleId] = useState<string | null>(null);

  const [isViewMode, setIsViewMode] = useState(false);

  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const [updateAttempted, setUpdateAttempted] = useState(false);

  const [search, setSearch] = useState("");

  // ✅ For View
  const openModalCommon = async (roleId: string) => {
    try {
      const response = await RoleService.getRoleById(roleId);

      if (response?.data) {
        setSelectedRole(response.data);
        // setShowEditModal(true)

        // ⬇ programmatically show modal after it's in DOM
        const modalEl = document.getElementById("editRoleModal");
        if (modalEl) {
          const modal = new Modal(modalEl);
          modal.show();
        }
      } else {
        showToast("error", response?.message || "Failed to fetch role details");
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Fetch role details failed";
      showToast("error", errorMsg);
    }
  };

  const openViewModal = (roleId: string) => {
    setIsViewMode(true);
    openModalCommon(roleId);
  };

  const openDeleteModal = (roleId: string) => {
    setDeleteRoleId(roleId);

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
  const fetchRoles = async (
    pageNum: number = page,
    pageSize: number = rowsPerPage,
    searchParam: string = search
  ) => {
    try {
      const response = await RoleService.getRoles({
        page: searchParam?undefined:pageNum + 1, // if API is 1-based
        page_size: searchParam?undefined:pageSize,
        search: searchParam,
      });

      if (response?.data) {
        setRoles(response?.data?.results);
        setTotalRecords(response.data?.count || response.total || 0);
        // setTotalPages(response.total_pages || Math.ceil((response.count || 0) / pageSize));
      } else {
        showToast("error", response?.message || "Failed to fetch roles");
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch roles";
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
      fetchRoles(page, rowsPerPage, search); // pass search state here
    }, 500); // wait 500ms after user stops typing

    const userDetail = localStorage.getItem("userDetail");
    if (userDetail) {
      const parsed = JSON.parse(userDetail);
      if (parsed?.id) setLoginUser(parsed.id);
    }

    return () => clearTimeout(delayDebounce);
  }, [page, rowsPerPage, search]); // include search in dependencies

  // ✅ Add Role
  const handleAddRole = async () => {
    setAttemptedSubmit(true);

    if (!newRole.name.trim()) {
      showToast("error", "Role Name is required");
      return; // stop here if empty
    }

    try {
      const payload = {
        name: newRole.name.trim(),
        is_active: newRole.is_active,
        created_by: created_by,
      };

      const response = await RoleService.addRole(payload);

      if (response?.data) {
        showToast("success", response?.message || "Role added successfully");
        setNewRole({ name: "", is_active: true, created_by: "" });
        setAttemptedSubmit(false);
        fetchRoles(page);

        const modalEl = document.getElementById("addRoleModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
          modalEl.addEventListener("hidden.bs.modal", () => modal.dispose(), {
            once: true,
          });
        }
      } else {
        showToast("error", response?.message || "Failed to add role");
      }
    } catch (error: any) {
      let errorMsg = "Add role failed";

      if (error) {
        // Case 1: standard error message from backend
        if (typeof error.message === "string") {
          errorMsg = error.message;
        }
        // Case 2: field-level validation error (e.g. { name: ["role with this name already exists."] })
        else {
          const firstKey = Object.keys(error)[0];
          if (
            firstKey &&
            Array.isArray(error[firstKey]) &&
            error[firstKey].length > 0
          ) {
            errorMsg = error[firstKey][0];
          }
        }
      } else if (error.message) {
        errorMsg = error.message;
      }

      console.error("❌ Add error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  // ✅ Delete Role
  const handleDelete = async () => {
    if (!deleteRoleId) return;
    try {
      const response = await RoleService.deleteRole(deleteRoleId);

      if (response?.data) {
        showToast("success", response?.message || "Role deleted successfully");
        fetchRoles(page);

        const modalEl = document.getElementById("deleteModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
        }

        setDeleteRoleId(null);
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

  const openEditModal = async (roleId: string) => {
    try {
      const response = await RoleService.getRoleById(roleId);

      if (response?.data) {
        setSelectedRole(response.data);
        setIsViewMode(false);

        // open Bootstrap modal
        const modalEl = document.getElementById("editRoleModal");
        if (modalEl) {
          const modal = new Modal(modalEl);
          modal.show();
        }
      } else {
        showToast("error", response?.message || "Failed to fetch role details");
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Fetch role details failed";
      console.error("❌ Role details error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  // ✅ Update Role
  const handleUpdate = async () => {
    setUpdateAttempted(true);

    if (!selectedRole?.name?.trim()) {
      showToast("error", "Role Name is required");
      return;
    }

    try {
      const response = await RoleService.updateRole(selectedRole.id, {
        name: selectedRole.name.trim(),
        is_active: selectedRole.is_active,
      });

      if (response?.data) {
        showToast("success", response?.message || "Role updated successfully");
        setUpdateAttempted(false);
        fetchRoles(page);

        const modalEl = document.getElementById("editRoleModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
        }
      } else {
        showToast("error", response?.message || "Failed to update role");
      }
    } catch (error: any) {
      let errorMsg = "Add role failed";

      if (error) {
        // Case 1: standard error message from backend
        if (typeof error.message === "string") {
          errorMsg = error.message;
        }
        // Case 2: field-level validation error (e.g. { name: ["role with this name already exists."] })
        else {
          const firstKey = Object.keys(error)[0];
          if (
            firstKey &&
            Array.isArray(error[firstKey]) &&
            error[firstKey].length > 0
          ) {
            errorMsg = error[firstKey][0];
          }
        }
      } else if (error.message) {
        errorMsg = error.message;
      }

      console.error("❌ Add error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  return (
    <>
      <div className="my-profile">
        <div className="page-head d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <p className="page-title">Role Management</p>
          <div className="d-flex gap-4">
            {/* Search Bar */}
            <div
              className="input-group search overflow-hidden"
              id="menu-search-role"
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
              id="menu-add-role"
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
              <span className="btn-text">Add New Role</span>
            </button>
          </div>
        </div>

        <div
          className={`d-none d-md-block table-responsive ${styles.customtTable}`}
        >
          <table className='table'>
            <thead>
              <tr>
                <th scope="col">Role Name</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {roles?.length > 0 ? (
                roles?.map((role, index) => (
                  <tr key={index}>
                    <td>{role.name}</td>
                    <td>
                      <span
                        className={
                          role.is_active === true ? "success" : "alert"
                        }
                      >
                        {role.is_active === true ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <Tippy content="View Role">
                          <button
                            className="btn p-0"
                            id="menu-view-role"
                            onClick={() => openViewModal(role.id)}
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
                        </Tippy>

                        <Tippy content="Edit Role">
                          <button
                            className="btn p-0"
                            id="menu-edit-role"
                            onClick={() => openEditModal(role.id)}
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
                        </Tippy>

                        <Tippy content="Delete Role">
                          <button
                            className="btn p-0"
                            id="menu-delete-role"
                            onClick={() => openDeleteModal(role.id)}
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
                        </Tippy>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="text-center">
                    No roles found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className='pagination-block'>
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

        {/* Table card view */}
        <div className={`row d-block d-md-none ${cardStyles.tableCard}`}>
          {roles?.length > 0 ? (
            roles?.map((role: any, idx: number) => (
              <div key={role?.id ?? idx} className='col-12 col-md-6'>
                <div className='border-blk p-3 mb-0'>
                  <div className='d-flex justify-content-between align-items-center mb-2'>
                    <p className={`${styles.tableTitle} mb-0`}>
                      {role?.name || '—'}
                    </p>
                    <Dropdown align='end'>
                      <Dropdown.Toggle
                        as='button'
                        className='btn btn-link text-muted p-1 border-0 shadow-none no-caret'
                      >
                        <svg
                          width='24'
                          height='24'
                          viewBox='0 0 24 24'
                          fill='none'
                          xmlns='http://www.w3.org/2000/svg'
                        >
                          <circle
                            cx='6.06206'
                            cy='11.5557'
                            r='1.45805'
                            fill='#565C66'
                          />
                          <circle
                            cx='11.8943'
                            cy='11.5557'
                            r='1.45805'
                            fill='#565C66'
                          />
                          <circle
                            cx='17.7265'
                            cy='11.5557'
                            r='1.45805'
                            fill='#565C66'
                          />
                        </svg>
                      </Dropdown.Toggle>

                      <Dropdown.Menu>
                        <Dropdown.Item onClick={() => openViewModal(role?.id)}>
                          View role
                        </Dropdown.Item>
                        <Dropdown.Item onClick={() => openEditModal(role?.id)}>
                          Edit role
                        </Dropdown.Item>
                        <Dropdown.Item
                          className='text-danger'
                          onClick={() => openDeleteModal(role?.id)}
                        >
                          Delete
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>

                  <div className='d-flex flex-column'>
                    <div className='d-flex flex-wrap gap-2 align-items-center'>
                      <div className='d-flex align-items-center flex-fill'>
                        <small className='text-muted me-2'>
                          {role.is_active === true ? 'Active' : 'Inactive'}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className='text-center py-3'>No Roles Found</div>
          )}

          <div className='pagination-block'>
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

      {/* Edit Modal */}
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
                {isViewMode ? "View Role" : "Edit Role"}
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">
                  Role Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className={`form-control ${
                    !selectedRole?.name && updateAttempted ? "is-invalid" : ""
                  }`}
                  value={selectedRole?.name || ""}
                  readOnly={isViewMode}
                  placeholder="Enter role name"
                  onChange={(e) =>
                    setSelectedRole({ ...selectedRole, name: e.target.value })
                  }
                />
                {!selectedRole?.name && updateAttempted && (
                  <div className="invalid-feedback">Role Name is required.</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  disabled={isViewMode}
                  value={selectedRole?.is_active ? "active" : "inactive"}
                  onChange={(e) =>
                    setSelectedRole({
                      ...selectedRole,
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

      {/* Add Role Model */}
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
                Add New Role
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">
                  Role Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className={`form-control ${
                    !newRole.name && attemptedSubmit ? "is-invalid" : ""
                  }`}
                  value={newRole.name}
                  onChange={(e) =>
                    setNewRole({ ...newRole, name: e.target.value })
                  }
                  placeholder="Enter role name"
                />
                {!newRole.name && attemptedSubmit && (
                  <div className="invalid-feedback">Role Name is required.</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={newRole.is_active ? "active" : "inactive"} // convert boolean → string for the UI
                  onChange={
                    (e) =>
                      setNewRole({
                        ...newRole,
                        is_active: e.target.value === "active",
                      }) // convert string → boolean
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
