import type { SelectChangeEvent } from '@mui/material'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from 'bootstrap'
import styles from '../../../../assets/styles/table.module.scss'
import Pagination from '../../../../components/pagination/pagination'
import { SiteService } from '../../services/siteApis'
import Tippy from '@tippyjs/react'
import cardStyles from '../../../../assets/styles/card.module.scss'
import Dropdown from 'react-bootstrap/Dropdown'

export const ListingSite = () => {
  const navigate = useNavigate();
  const startDateRef = useRef<HTMLInputElement>(null);
  const endDateRef = useRef<HTMLInputElement>(null);

  const [page, setPage] = useState(0); // zero-based index
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [totalRecords, setTotalRecords] = useState(0);
  const [search, setSearch] = useState("");

  const [sites, setSites] = useState([]);

  const [deleteSiteId, setDeleteSiteId] = useState<string | null>(null);

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0); // reset to first page when changing rows per page
  };

  const getAllSites = async (
    pageNum: number = page,
    pageSize: number = rowsPerPage,
    searchParam: string = search
  ) => {
    try {
      const response = await SiteService.getSites({
        page: searchParam?undefined:pageNum + 1, // if API is 1-based
        page_size: searchParam?undefined:pageSize,
        search: searchParam,
      });

      if (response?.data) {
        setSites(response?.data?.results);
        setTotalRecords(response?.data?.count || 0);
      } else {
        showToast("error", response?.message || "Failed to fetch sites");
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message || err.message || "Failed to fetch sites";
      console.error("❌ Fetch error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  // Fetch listings on mount

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      getAllSites(page, rowsPerPage, search);
    }, 500);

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

  const openDeleteModal = (siteId: string) => {
    setDeleteSiteId(siteId);

    const modalEl = document.getElementById("deleteModal");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  };

  // ✅ Delete Site
  const handleDelete = async () => {
    if (!deleteSiteId) return;
    try {
      const response = await SiteService.deletesite(deleteSiteId);

      if (response?.data) {
        showToast("success", response?.message || "Site deleted successfully");
        getAllSites(page);

        const modalEl = document.getElementById("deleteModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
        }
        setDeleteSiteId(null);
      } else {
        showToast("error", response?.message || "Failed to delete site");
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message || error.message || "Delete role failed";
      console.error("❌ Delete error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  return (
    <>
      <div className="my-profile">
        <div className="page-head d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <p className="page-title">Site List</p>
          <div className="d-flex gap-2">
            <div className="input-group overflow-hidden" id="menu-search-site">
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
            {/* Filter Button*/}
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
              <span className='btn-text'>Filter</span>
            </button> */}

            {/* Add New Site Button */}
            <button
              className="btn btn-primary gap-2 d-flex align-items-center text-nowrap"
              id="menu-add-site"
              onClick={() => navigate(`/sites/create`)}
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
              <span className="btn-text">Add Site</span>
            </button>
          </div>
        </div>

        <div
          className={`d-none d-md-block table-responsive ${styles.customtTable}`}
        >
          <table className='table'>
            <thead>
              <tr>
                <th scope="col">Site Address</th>
                <th scope="col">Created By</th>
                <th scope="col">Coordinator</th>
                <th scope="col">Start Date</th>
                <th scope="col">End Date</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {sites?.length > 0 ? (
                sites?.map((site: any) => (
                  <tr>
                    <td>
                      {site?.site_address?.street_address +
                        "," +
                        site?.site_address?.suburb +
                        "," +
                        site?.site_address?.state}
                    </td>
                    <td>{site?.added_by_name}</td>
                    <td>{site?.inspector_name}</td>
                    <td>
                      {site?.start_date
                        ? new Date(site?.start_date).toLocaleDateString()
                        : "—"}
                    </td>
                    <td>
                      {site?.end_date
                        ? new Date(site?.end_date).toLocaleDateString()
                        : "—"}
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        {/* View Site Icon*/}
                        <Tippy content="View Site">
                          <button
                            className="btn p-0"
                            id="menu-view-site"
                            onClick={() => navigate(`/sites/view/${site?.id}`)}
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
                        </Tippy>

                        {/* Edit Site Icon*/}
                        <Tippy content="Edit Site">
                          <button
                            className="btn p-0"
                            id="menu-edit-site"
                            onClick={() => navigate(`/sites/edit/${site?.id}`)}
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
                        </Tippy>

                        <Tippy content="Delete Site">
                          <button
                            className="btn p-0"
                            id="menu-delete-site"
                            onClick={() => openDeleteModal(site?.id)}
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
                    No sites found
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
          {sites?.length > 0 ? (
            sites?.map((site: any, idx: number) => (
              <div key={site?.id ?? idx} className='col-12 col-md-6'>
                <div className='border-blk p-3 mb-0'>
                  <div className='d-flex justify-content-between align-items-center mb-2'>
                    <p className={`${styles.tableTitle} mb-0`}>
                      {site?.site_address?.street_address},
                      {site?.site_address?.suburb},{site?.site_address?.state}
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
                          onClick={() => navigate(`/sites/view/${site?.id}`)}
                        >
                          View site
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => navigate(`/sites/edit/${site?.id}`)}
                        >
                          Edit site
                        </Dropdown.Item>
                        <Dropdown.Item
                          className='text-danger'
                          onClick={() => openDeleteModal(site?.id)}
                        >
                          Delete
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>

                  <div className='d-flex flex-column'>
                    <div className='d-flex align-items-center mb-2'>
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
                            d='M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z'
                          />
                        </svg>
                      </span>
                      <small className='text-muted'>
                        {site?.inspector_name}
                      </small>
                    </div>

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
                          {site?.start_date
                            ? new Date(site?.start_date).toLocaleDateString()
                            : '—'}
                        </small>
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
                          {site?.start_date
                            ? new Date(site?.end_date).toLocaleDateString()
                            : '—'}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className='text-center py-3'>No Sites Found</div>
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
                data-bs-dismiss="modal"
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
    </>
  );
};
