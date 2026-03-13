import styles from '../../../assets/styles/table.module.scss'
import { useEffect, useState, useRef } from 'react'
import type { SelectChangeEvent } from '@mui/material'
import { PlanService } from '../plan-management/services/planAPIs'
import { showToast } from '@/utils/toastr/ToastNotification'
import { toTitleCase } from '@/components/helper/titleCase'
import Pagination from '@/components/pagination/pagination'
import { UserActivityService } from '../masterService'
import { Modal } from 'bootstrap'
export const LoginActivity = () => {
  const startDateRef = useRef<HTMLInputElement>(null)
  const endDateRef = useRef<HTMLInputElement>(null)
  const [page, setPage] = useState(0) // zero-based index
  const [rowsPerPage, setRowsPerPage] = useState(5)
  const [totalRecords, setTotalRecords] = useState(0)

  const [userActivity, setUserActivity] = useState([])

  const [search, setSearch] = useState('')
  //Filter logic
  const [filters, setFilters] = useState({
    user_account_type: "",
    device_type: "",
    startDate: "",
    endDate: "",
  });

  const applyFilter = () => {
    setFilters({ ...filters }); // triggers useEffect → fetch with filters
  };

  const clearFilter = () => {
    setFilters({
      user_account_type: "",
      device_type: "",
      startDate: "",
      endDate: "",
    });
  };

  const openFilterModal = () => {
    const modalEl = document.getElementById("filterModal");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  };

  const handleChangePage = (newPage: number) => {
    setPage(newPage)
  }

  const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value))
    setPage(0) // reset to first page when changing rows per page
  }

  const getUserActivities = async (
    pageNum: number = page,
    pageSize: number = rowsPerPage,
    searchParam: string = search,
    filterData: any = filters
  ) => {
    try {
      const response = await UserActivityService.getUserActvity({
          page: searchParam ? undefined : pageNum + 1, // if API is 1-based
          page_size: searchParam ? undefined : pageSize,
          search: searchParam,
          user_account_type: filterData.user_account_type || undefined,
          device_type: filterData.device_type || undefined,
          created_date_from: filterData.startDate || undefined,
          created_date_to: filterData.endDate || undefined,
        },'');

      if (response?.data) {
        setUserActivity(response?.data?.results)
        setTotalRecords(response?.data?.count || 0)
      } else {
        showToast('error', response?.message || 'Failed to fetch user activity')
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        'Failed to fetch user activity'
      console.error('❌ Fetch error:', errorMsg)
      showToast('error', errorMsg)
    }
  }

  // Fetch user activity on mount
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      getUserActivities(page, rowsPerPage, search, filters)
    }, 500) // wait 500ms after user stops typing

    return () => clearTimeout(delayDebounce)
  }, [page, rowsPerPage, search, filters])

  const handleStartIconClick = () => {
    const input = startDateRef.current;
    if (input) {
      if (typeof input.showPicker === "function") {
        input.showPicker();
      } else {
        input.focus();
      }
    }
  }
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

  return (
    <>
      <div className='my-profile'>
        <div className='page-head d-flex justify-content-between align-items-center gap-3 flex-wrap'>
          <p className='page-title'>Login Activities</p>
          <div className='d-flex gap-2'>
            <div className='input-group overflow-hidden' id='menu-search-user'>
              <input
                type='text'
                className='form-control border-0 p-0'
                placeholder='Search'
                aria-label='Search'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <span className='input-group-text bg-transparent border-0 p-0'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke-width='1.5'
                  stroke='currentColor'
                  width='15'
                  height='15'
                >
                  <path
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    d='m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z'
                  />
                </svg>
              </span>
            </div>
            {/* Filter Button*/}
            <button
              className='btn d-flex align-items-center gap-2'
              onClick={openFilterModal}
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
            </button>
          </div>
        </div>

        <div className={`table-responsive ${styles.customtTable}`}>
          <table className='table'>
            <thead>
              <tr>
                <th scope='col'>User Name</th>
                <th scope='col'>User Type</th>
                <th scope='col'>Device Type</th>
                <th scope='col'>OS</th>
                <th scope='col'>Browser</th>
                <th scope='col'>Last Login</th>
              </tr>
            </thead>
            <tbody>
              {userActivity.length > 0 ? (
                userActivity.map((activity: any) => (
                  <tr>
                    <td>{toTitleCase(activity?.user?.full_name)}</td>
                    <td>{activity?.user?.account_type}</td>
                    <td>{activity?.device_type}</td>
                    <td>{activity?.os}</td>
                    <td>{activity?.browser}</td>
                    <td>
                      {activity?.timestamp
                        ? new Date(activity.timestamp).toLocaleString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                          hour12: true
                        })
                        : '-'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className='text-center'>
                    No user activity found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Filter Modal */}
          <div
            className='modal fade'
            id='filterModal'
            tabIndex={-1}
            aria-labelledby='filterLabel'
            aria-hidden='true'
          >
            <div className='modal-dialog modal-dialog-centered delete-modal'>
              <div className='modal-content'>
                <div className='modal-header'>
                  <h4 className='modal-title fs-5' id='exampleModalLabel'>
                    Filter
                  </h4>
                  <button
                    type='button'
                    className='btn-close'
                    data-bs-dismiss='modal'
                    aria-label='Close'
                  ></button>
                </div>
                <div className='modal-body'>
                  <div className='mb-3 d-flex flex-column'>
                    <label htmlFor='role' className='form-label'>
                      User Type
                    </label>
                    <select
                      className='form-control'
                      value={filters.user_account_type}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          user_account_type: e.target.value,
                        })
                      }
                    >
                      <option value=''>Select Type</option>
                      <option value='INDIVIDUAL'>INDIVIDUAL</option>
                      <option value='ORGANIZATION'>ORGANIZATION</option>
                      <option value='ORG_USER'>ORG_USER</option>
                    </select>
                  </div>
                  <div className='mb-3 d-flex flex-column'>
                    <label htmlFor='role' className='form-label'>
                      Device
                    </label>
                    <select
                      className='form-control'
                      value={filters.device_type}
                      onChange={(e) =>
                        setFilters({ ...filters, device_type: e.target.value })
                      }
                    >
                      <option value=''>Select Device</option>
                      <option value='Desktop'>Desktop</option>
                      <option value='Mobile'>Mobile</option>
                    </select>
                  </div>
                  <div className='row'>
                    <div className='col-12 col-md-6 mb-md-0'>
                      <div>
                        <label className='form-label'>Login Date From</label>
                        <div className='position-relative'>
                          <input
                            type='date'
                            className='form-control pe-5'
                            id='startDate'
                            name='startDate'
                            ref={startDateRef}
                            value={filters.startDate}
                            onChange={(e) =>
                              setFilters({
                                ...filters,
                                startDate: e.target.value,
                              })
                            }
                          />
                          <span
                            className='h-5 w-5 text-gray-500 position-absolute top-50 end-0 translate-middle-y me-3 cursor-pointer'
                            onClick={handleStartIconClick}
                          >
                            <svg
                              width='20'
                              height='20'
                              xmlns='http://www.w3.org/2000/svg'
                              fill='none'
                              viewBox='0 0 24 24'
                              strokeWidth='1.5'
                              stroke='#565C66'
                            >
                              <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                d='M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5'
                              />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* End Date */}
                    <div className='col-12 col-md-6 mb-md-0'>
                      <div>
                        <label className='form-label'>Login Date To</label>
                        <div className='position-relative'>
                          <input
                            type='date'
                            className='form-control pe-5'
                            id='endDate'
                            name='endDate'
                            ref={endDateRef}
                            value={filters.endDate}
                            onChange={(e) =>
                              setFilters({
                                ...filters,
                                endDate: e.target.value,
                              })
                            }
                          />
                          <span
                            className='h-5 w-5 text-gray-500 position-absolute top-50 end-0 translate-middle-y me-3 cursor-pointer'
                            onClick={handleEndIconClick}
                          >
                            <svg
                              width='20'
                              height='20'
                              xmlns='http://www.w3.org/2000/svg'
                              fill='none'
                              viewBox='0 0 24 24'
                              strokeWidth='1.5'
                              stroke='#565C66'
                            >
                              <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                d='M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5'
                              />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3'>
                  <button
                    type='button'
                    className='btn btn-secondary'
                    data-bs-dismiss='modal'
                    onClick={clearFilter}
                  >
                    Clear filter
                  </button>
                  <button
                    type='button'
                    className='btn btn-primary'
                    data-bs-dismiss='modal'
                    onClick={applyFilter}
                  >
                    Apply filter
                  </button>
                </div>
              </div>
            </div>
          </div>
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
    </>
  ) 
}
