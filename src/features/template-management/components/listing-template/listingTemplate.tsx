import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TemplateService } from '../../services/templateAPIs'
import './listingTemplate.scss'
import styles from '../../../../assets/styles/table.module.scss'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import Pagination from '../../../../components/pagination/pagination'
import type { SelectChangeEvent } from '@mui/material'
import { Modal } from 'bootstrap'
import { useUser } from '../../../../context/UserContext'
import Tippy from '@tippyjs/react'
import Dropdown from 'react-bootstrap/Dropdown'
import cardStyles from '../../../../assets/styles/card.module.scss'

export const ListingTemplate = () => {
  const { accountType } = useUser();
  const navigate = useNavigate();

  const [templates, setTemplates] = useState<any[]>([]);
  const [page, setPage] = useState(0); // zero-based index
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [totalRecords, setTotalRecords] = useState(0);

  const [loginUser, setLoginUser] = useState("");

  const [deleteId, setTemplateId] = useState<string | null>(null);

  const [search, setSearch] = useState("");

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0); // reset to first page when changing rows per page
  };

  const fetchTemplates = async (
    pageNum: number = page,
    pageSize: number = rowsPerPage,
    searchParam: string = search
  ) => {
    try {
      const response = await TemplateService.getTemplates({
        page: searchParam?undefined:pageNum + 1, // if API is 1-based
        page_size: searchParam?undefined:pageSize,
        search: searchParam,
      });

      if (response?.data) {
        setTemplates(response?.data?.results);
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

  // Fetch templates on mount
  useEffect(() => {
    const userDetail = localStorage.getItem("userDetail");
    if (userDetail) {
      const parsed = JSON.parse(userDetail);
      if (parsed?.id) setLoginUser(parsed.id);
    }

    const delayDebounce = setTimeout(() => {
      fetchTemplates(page, rowsPerPage, search);
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [page, rowsPerPage, search]);

  const openDeleteModal = (templateId: string) => {
    setTemplateId(templateId);

    const modalEl = document.getElementById("deleteModal");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  };

  const navigateEdit = (id?: string) => {
    if (!id) return;
    navigate(`/templates/edit/${id}`);
  };

  const navigateToView = (id?: string) => {
    if (!id) return;
    navigate(`/templates/view/${id}`);
  };

  const navigateToCreate = () => {
    navigate(`/templates/create`);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const response = await TemplateService.deleteTemplate(deleteId);

      if (response?.status === 200) {
        showToast(
          "success",
          response?.message || "Template deleted successfully"
        );
        fetchTemplates(page); // ⬅️ Make sure you have this function to refetch templates

        const modalEl = document.getElementById("deleteModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
        }

        setTemplateId(null);
      } else {
        showToast("error", response?.message || "Failed to delete template");
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Delete template failed";
      console.error("❌ Delete error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  const handleClone = async (templateId: string) => {
    try {
      const response = await TemplateService.cloneTemplate(templateId);
      if (response?.status === 200 || response?.status === 201) {
        showToast("success", "Template cloned successfully");
        fetchTemplates(page);
      } else {
        showToast("error", response?.message || "Failed to clone template");
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || error.message || "Clone template failed";
      showToast("error", errorMsg);
    }
  };

  return (
    <>
      <div className="my-profile">
        <div className="page-head d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <p className="page-title">Templates List</p>
          <div className="d-flex gap-3">
            <div
              className="input-group search overflow-hidden"
              id="menu-search-templates"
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
            {accountType !== "ORG_USER" && (
              <button
                className="btn btn-primary gap-2 d-flex align-items-center text-nowrap"
                id="menu-add-templates"
                onClick={() => navigateToCreate()}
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
                <span className="btn-text">Add New Template</span>
              </button>
            )}
          </div>
        </div>

        <div
          className={`d-none d-md-block table-responsive ${styles.customtTable}`}
        >
          <table className='table'>
            <thead>
              <tr>
                <th scope="col">Template Name</th>
                <th scope="col">Description</th>
                <th scope="col">Date Created</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {templates?.length > 0 ? (
                templates.map((template: any, index: number) => (
                  <tr key={template.id || index}>
                    <td>{template.title || "—"}</td>
                    <td>{template.description || "—"}</td>
                    <td>
                      {template.created_at
                        ? new Date(template.created_at).toLocaleDateString()
                        : "—"}
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        {/* 👁 View Button */}
                        <Tippy content="View Template">
                          <button
                            className="btn p-0"
                            id="menu-view-templates"
                            onClick={() => navigateToView(template?.id)}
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

                        {/* ✏️ Edit Button */}
                        <Tippy content="Edit Template">
                          {loginUser === template?.added_by && (
                            <button
                              className="btn p-0"
                              id="menu-edit-templates"
                              onClick={() => navigateEdit(template?.id)}
                            >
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
                          )}
                        </Tippy>

                        {/* 🗑 Delete Button */}
                        <Tippy content="Delete Template">
                          {loginUser === template?.added_by && (
                            <button
                              className="btn p-0"
                              id="menu-delete-templates"
                              onClick={() => openDeleteModal(template?.id)}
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
                          )}
                        </Tippy>
                        {/* Clone feature */}
                        {loginUser === template?.added_by && (
                        <Tippy content="Clone Template">
                          <button
                            className="btn p-0"
                            onClick={() => handleClone(template?.id)}
                          >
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
                                d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 6.5v-1.875a3.375 3.375 0 0 0-3.375-3.375H9.75"
                              />
                            </svg>
                          </button>
                        </Tippy>
                        )}

                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center">
                    No templates found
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
          {templates?.length > 0 ? (
            templates?.map((template: any, idx: number) => (
              <div key={template?.id ?? idx} className='col-12 col-md-6'>
                <div className='border-blk p-3 mb-0'>
                  <div className='d-flex justify-content-between align-items-center mb-2'>
                    <p className={`${styles.tableTitle} mb-0`}>
                      {template?.title || '—'}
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
                        <Dropdown.Item
                          onClick={() => navigateToView(template?.id)}
                        >
                          View template
                        </Dropdown.Item>
                         {loginUser === template?.added_by && (
                        <Dropdown.Item
                          onClick={() => navigateEdit(template?.id)}
                        >
                          Edit template
                        </Dropdown.Item>
                         )}
                         {loginUser === template?.added_by && (
                        <Dropdown.Item
                          className='text-danger'
                          onClick={() => openDeleteModal(template?.id)}
                        >
                          Delete
                        </Dropdown.Item>
                         )}
                         {loginUser === template?.added_by && (
                         <Dropdown.Item onClick={() => handleClone(template?.id)}>
                           Clone template
                         </Dropdown.Item>
                         )}
                      </Dropdown.Menu>
                      
                    </Dropdown>
                  </div>

                  <div className='d-flex flex-column'>
                    <div className='d-flex flex-wrap gap-2 align-items-center'>
                      <div className='d-flex align-items-center flex-fill'>
                        <span className='text-muted me-2'>
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            fill='none'
                            viewBox='0 0 24 24'
                            strokeWidth='1.5'
                            stroke='currentColor'
                            width='16'
                            height='16'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              d='M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5'
                            />
                          </svg>
                        </span>
                        <small className='text-muted me-2'>
                          {template.created_at
                            ? new Date(template.created_at).toLocaleDateString()
                            : '—'}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className='text-center py-3'>No Templates Found</div>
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
    </>
  );
};
