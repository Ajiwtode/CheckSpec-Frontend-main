import { containerClasses, type SelectChangeEvent } from '@mui/material'
import { showToast } from '../../utils/toastr/ToastNotification'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Pagination from '../../components/pagination/pagination'
import { fetchTransactionList } from './service'
import { toTitleCase } from '../../components/helper/titleCase'
import { formatDateToDDMMYYYY, getLocalTimeOnly } from '../../utils/dateFormats'
import styles from '../../assets/styles/table.module.scss'
import Dropdown from 'react-bootstrap/Dropdown'
import cardStyles from '../../assets/styles/card.module.scss'

export const TransactionHistory = () => {
  const navigate = useNavigate();
  const startDateRef = useRef<HTMLInputElement>(null);
  const endDateRef = useRef<HTMLInputElement>(null);

  const [page, setPage] = useState(0); // zero-based index
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [totalRecords, setTotalRecords] = useState(0);
  const [search, setSearch] = useState("");

  const [history, setTransHistory] = useState([]);

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0); // reset to first page when changing rows per page
  };

  const getTransactionHistory = async (
    pageNum: number = page,
    pageSize: number = rowsPerPage,
    searchParam: string = search
  ) => {
    try {
      const response = await fetchTransactionList({
        page: pageNum + 1, // if API is 1-based
        page_size: pageSize,
        search: searchParam,
      });

      if (response?.data.data) {
        setTransHistory(response?.data?.data?.results);
        setTotalRecords(response?.data?.data?.count || 0);
      } else {
        showToast("error", response?.data.message || "Failed to fetch sites");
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
      getTransactionHistory(page, rowsPerPage, search);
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
  }
  const ACTION_TYPES = {
    scan: 'scan_limit',
    defect: 'defect_limit',
    inspection: 'inspection_token'
  }

  return (
    <>
      <div className="my-profile">
        <div className="page-head d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <p className="page-title">Transaction List</p>
          <div className="d-flex gap-2">
            <div
              className="input-group overflow-hidden"
              id="menu-search-trans-history"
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

          </div>
        </div>

        <div
          className={`d-none d-md-block table-responsive ${styles.customtTable}`}
        >
          <table className='table'>
            <thead>
              <tr>
                <th scope="col">User Name</th>
                <th scope="col">Action </th>
                <th scope="col">Token Use</th>
                <th scope="col">Ai token Use</th>
                <th scope="col">Date</th>
                <th scope="col">Time</th>
              </tr>
            </thead>
            <tbody>
              {history?.length > 0 ? (
                history?.map((item: any) => (
                  <tr>
                    <td>{item?.user_full_name}</td>
                    <td>{toTitleCase(item?.action)}</td>
                    <td>
                      {ACTION_TYPES[item?.action]}:{' '}
                      {item?.[ACTION_TYPES[item?.action]]}
                    </td>
                    <td>{item?.ai_token_used}</td>
                    <td>{formatDateToDDMMYYYY(item?.created_at)}</td>
                    <td>{getLocalTimeOnly(item?.created_at)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="text-center">
                    No transaction history found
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
          {history?.length > 0 ? (
            history?.map((item: any, idx: number) => (
              <div key={item?.id ?? idx} className='col-12 col-md-6'>
                <div className='border-blk p-3 mb-0'>
                  <div className='d-flex justify-content-between align-items-center mb-2'>
                    <p className={`${styles.tableTitle} mb-0`}>
                      {item?.user_full_name}
                    </p>
                  </div>

                  <div className='d-flex flex-column'>
                    <div className='d-flex mb-2'>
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
                            d='M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'
                          />
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z'
                          />
                        </svg>
                      </span>
                      <small className='text-muted'>
                        {toTitleCase(item?.action)}
                      </small>
                    </div>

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
                        {item?.ai_token_used}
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
                          {formatDateToDDMMYYYY(item?.created_at)}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className='text-center py-3'>No Users Found</div>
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
