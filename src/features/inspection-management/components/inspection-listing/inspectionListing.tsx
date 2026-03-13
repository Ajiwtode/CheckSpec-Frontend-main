import type { SelectChangeEvent } from '@mui/material'
import { useSearchParams } from 'react-router-dom' 
import cardStyles from '../../../../assets/styles/card.module.scss'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from 'bootstrap'
import styles from '../../../../assets/styles/table.module.scss'
import Pagination from '../../../../components/pagination/pagination'
import { InspectionService } from '../../services/inspectionApis'
import { useUser } from '../../../../context/UserContext'
import { UserService } from '../../../user-management/services/userApis'
import Tippy from '@tippyjs/react'
import Dropdown from 'react-bootstrap/Dropdown'

export const ListingInspection = () => {
  const navigate = useNavigate();
  const { accountType } = useUser();
  const [searchParams] = useSearchParams();
  const startDateRef = useRef<HTMLInputElement>(null);
  const endDateRef = useRef<HTMLInputElement>(null);

  const [page, setPage] = useState(0); // zero-based index
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [totalRecords, setTotalRecords] = useState(0);
  const [search, setSearch] = useState("");

  const [inspections, setInspections] = useState<any | null>([]);

  const [deleteInspectionId, setDeleteInspectionId] = useState<string | null>(
    null
  );

  // Filter Logic
  const [filters, setFilters] = useState({
    inspector: "",
    status: "",
    startDate: "",
    endDate: "",
  });

  const [coordinators, setCoordinators] = useState<any[]>([]);

  const fetchInspectors = async (searchText: string = "") => {
    try {
      const response = await UserService.getUsers({
        page: 1,
        page_size: '',
        search: searchText,
        account_type: '',
        is_active: '',
        created_date_from: '',
        created_date_to: ''
      },'')

      if (response?.data?.results) {
        setCoordinators(response.data.results);
      }
    } catch (err: any) {
      showToast("error", err.message || "Failed to fetch inspectors");
    }
  };
  useEffect(() => {
    fetchInspectors();
  }, []);

  useEffect(() => {
  // Read status from URL query params and set it in filters
  const statusFromUrl = searchParams.get('status');
  if (statusFromUrl) {
    setFilters(prev => ({ ...prev, status: statusFromUrl }));
    }
  }, [searchParams]);

  const applyFilter = () => {
    setFilters({ ...filters }); // triggers useEffect
  };

  const clearFilter = () => {
    setFilters({
      inspector: "",
      status: "",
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
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0); // reset to first page when changing rows per page
  };

  const getAllInspections = async (
    pageNum: number = page,
    pageSize: number = rowsPerPage,
    searchParam: string = search,
    filterData: any = filters
  ) => {
    try {
      const response = await InspectionService.getInspections({
        page: searchParam?undefined:pageNum + 1, // if API is 1-based
        page_size: searchParam?undefined:pageSize,
        search: searchParam,
        inspector: filterData.inspector || undefined,
        status: filterData.status || undefined,
        inspection_date_from: filterData.startDate || undefined,
        inspection_date_to: filterData.endDate || undefined,
      });

      if (response?.data) {
        setInspections(response?.data?.results);
        setTotalRecords(response?.data?.count || 0);
      } else {
        showToast("error", response?.message || "Failed to fetch inspections");
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch inspections";
      console.error("❌ Fetch error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  // Fetch listings on mount

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      getAllInspections(page, rowsPerPage, search, filters);
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [page, rowsPerPage, search, filters]);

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


const openDeleteModal = (inspection: any) => {
  if (accountType === 'ORG_USER') {
    // Check if inspection is completed
    if (inspection?.status === 'COMPLETED') {
      const modalEl = document.getElementById("accessDeniedModal");
      if (modalEl) {
        const modal = new Modal(modalEl);
        modal.show();
      }
      return;
    }
    
    // Check if inspection was added by organization account type
    const addedByUser = inspection?.added_by;
    if (addedByUser?.account_type === 'ORGANIZATION') {
      const modalEl = document.getElementById("deletePermissionModal");
      if (modalEl) {
        const modal = new Modal(modalEl);
        modal.show();
      }
      return;
    }
  }

  setDeleteInspectionId(inspection?.id);
  const modalEl = document.getElementById("deleteModal");
  if (modalEl) {
    const modal = new Modal(modalEl);
    modal.show();
  }
};



  // ✅ Delete Inspection
  const handleDelete = async () => {
    if (!deleteInspectionId) return;
    try {
      const response = await InspectionService.deleteInspection(
        deleteInspectionId
      );

      if (response?.data) {
        showToast(
          "success",
          response?.message || "Inspection deleted successfully"
        );
        getAllInspections(page);

        const modalEl = document.getElementById("deleteModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
        }
        setDeleteInspectionId(null);
      } else {
        showToast("error", response?.message || "Failed to delete inspection");
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Delete inspection failed";
      console.error("❌ Delete error:", errorMsg);
      showToast("error", errorMsg);
    }
  }

  const reportGenerateConfirmationModal = () => {
    const modalEl = document.getElementById("reportGenerateConfirmation");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  };

  const goToInspectionReport = (inspection: any) => {
    if (!inspection) return

    const isInspectionCompleted = inspection?.status === 'COMPLETED'

    if (!isInspectionCompleted) {
      reportGenerateConfirmationModal()
      return
    }
    
    // If report already exists, open it directly
    if (inspection?.report_doc) {
      window.open(inspection.report_doc, '_blank')
      return
    }

    const templateId = inspection.inspection_template?.id
    const inspectionId = inspection.id

    if (!templateId || !inspectionId) {
      console.error('Missing templateId or inspectionId:', {
        templateId,
        inspectionId
      })
      return
    }

    navigate(`/inspections/report/${templateId}?inspection_id=${inspectionId}`)
  }

  const checkInspectionAccess = (inspection: any) => {
  // Only restrict ORG_USER when inspection is completed
  if (accountType === 'ORG_USER' && inspection?.status === 'COMPLETED') {
    const modalEl = document.getElementById("accessDeniedModal");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
    return false;
  }
  return true; // Allow access for all other cases
  };

  const handleReviewInspection = (inspection: any) => {
    if (!checkInspectionAccess(inspection)) return;
    
    navigate(
      `/inspections/start/${inspection?.inspection_template?.id}?inspection_id=${inspection?.id}`
    );
  };

  const handleEditInspection = (inspection: any) => {
    if (!checkInspectionAccess(inspection)) return;
    
    navigate(`/inspections/edit/${inspection?.id}`);
  };

  return (
    <>
      <div className='my-profile'>
        <div
          className='sticky-top bg-white'
          style={{ zIndex: '1', padding: '0.1px' }}
        >
          <div className='page-head d-flex justify-content-between align-items-center gap-3 flex-wrap'>
           <h4 className='page-title'>Inspection Listing</h4>
            <div className='d-flex gap-2'>
              <div className='input-group overflow-hidden'>
                <input
                  type='text'
                  className='form-control border-0 p-0'
                  placeholder='Search'
                  aria-label='Search'
                  value={search}
                  onChange={e => setSearch(e.target.value)}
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

              {/* Add New Inspection Button */}
              {/* {accountType !== 'ORG_USER' && ( */}
                <button
                  className='btn btn-primary gap-2 d-flex align-items-center text-nowrap'
                  onClick={() => navigate(`/inspections/create`)}
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    viewBox='0 0 24 24'
                    fill='currentColor'
                    strokeWidth='2'
                    width='16'
                    height='16'
                  >
                    <path
                      fill-rule='evenodd'
                      d='M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z'
                      clip-rule='evenodd'
                    />
                  </svg>
                  <span className='btn-text'>Start New Inspection</span>
                </button>
              {/* )} */}
            </div>
          </div>
        </div>
        <div
          className={`d-none d-md-block table-responsive ${styles.customtTable}`}
        >
          <table className='table'>
            <thead>
              <tr>
                <th scope="col">Inspection Title</th>
                <th scope="col">Project Address</th>
                <th scope="col">Created By</th>
                <th scope="col">Inspector</th>
                <th scope="col">Date</th>
                <th scope="col">Status</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {inspections?.length > 0 ? (
                inspections?.map((inspection: any) => (
                  <tr>
                    <td>{inspection?.title}</td>
                    <td>
                      {inspection?.site?.site_address?.street_address},
                      {inspection?.site?.site_address?.suburb},
                      {inspection?.site?.site_address?.state}
                    </td>
                    <td>
                      {inspection?.added_by?.first_name +
                        " " +
                        inspection?.added_by?.last_name}
                    </td>
                    <td align="center">
                      {inspection?.inspector?.first_name +
                        " " +
                        inspection?.inspector?.last_name}
                    </td>
                    <td>
                      {inspection?.inspection_date
                        ? new Date(
                            inspection?.inspection_date
                          ).toLocaleDateString()
                        : "—"}
                    </td>
                    <td>
                      <span className={true === true ? "success" : "alert"}>
                        {inspection?.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        {/* Download Report DOCX */}
                        <Tippy content="Download Report">
                          <button
                            className='btn p-0'
                            onClick={() => goToInspectionReport(inspection)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="1.8"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                              <polyline points="7 10 12 15 17 10" />
                              <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                          </button>
                        </Tippy>

                        {/* Start Inspection */}
                        <Tippy content={inspection?.status === 'COMPLETED' ? "Review Inspection" : "Continue Inspection"}>
                          <button
                            className="btn p-0"
                            id="menu-start-inspection-report"
                            onClick={() => handleReviewInspection(inspection)}

                          >
                            {inspection?.status === 'COMPLETED' ? (
                             <svg
                              viewBox="0 0 18 21"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="1"
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                            >
                              <path
                                d="M14.25 2.65H3.75C2.92157 2.65 2.25 3.32157 2.25 4.15V14.65C2.25 15.4784 2.92157 16.15 3.75 16.15H14.25C15.0784 16.15 15.75 15.4784 15.75 14.65V4.15C15.75 3.32157 15.0784 2.65 14.25 2.65Z"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path d="M6 5.65H12" stroke-linecap="round" />
                              <path d="M6 8.65H12" stroke-linecap="round" />
                              <path d="M6 11.65H9" stroke-linecap="round" />
                            </svg>

                            ):(
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              role="img"
                              aria-hidden="true"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <line x1="12" y1="5" x2="12" y2="19"></line>
                              <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                            )}
                          </button>
                        </Tippy>

                        {/* View Inspection */}
                        <Tippy content="View Inspection Template">
                          <button
                            className="btn p-0"
                            id="menu-view-inspection"
                            onClick={() =>
                              navigate(`/inspections/view/${inspection?.id}`)
                            }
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

                        {/* Edit Inspection */}
                        <Tippy content="Edit Inspection Template">
                          <button
                            className="btn p-0"
                            id="menu-edit-inspection"
                          onClick={() => handleEditInspection(inspection)}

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

                        {/* Delete Inspection */}
                        <Tippy content="Delete Inspection">
                          <button
                            className="btn p-0"
                            id="menu-delete-inspection"
                            onClick={() => openDeleteModal(inspection)}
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
                    No inspections found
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
          {inspections?.length > 0 ? (
            inspections?.map((inspection: any, idx: number) => (
              <div key={inspection?.id ?? idx} className='col-12 col-md-6'>
                <div className='border-blk mb-0 table-card-view'>
                 <div className='d-flex justify-content-between align-items-center gap-2'>
                  <p className={`${styles.tableTitle} mb-0 table-card-title text-truncate`}>
                      {inspection?.title}
                    </p>
                    {/* <button className='btn btn-link text-muted p-1'>
                      <svg
                        width='24'
                        height='24'
                        viewBox='0 0 24 24'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <circle cx='6.06206' cy='11.5557' r='1.45805' fill='#565C66' />
                        <circle cx='11.8943' cy='11.5557' r='1.45805' fill='#565C66' />
                        <circle cx='17.7265' cy='11.5557' r='1.45805' fill='#565C66' />
                      </svg>
                    </button> */}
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
                            fill='#000'
                          />
                          <circle
                            cx='11.8943'
                            cy='11.5557'
                            r='1.45805'
                            fill='#000'
                          />
                          <circle
                            cx='17.7265'
                            cy='11.5557'
                            r='1.45805'
                            fill='#000'
                          />
                        </svg>
                      </Dropdown.Toggle>

                      <Dropdown.Menu>
                        <Dropdown.Item
                          onClick={() => goToInspectionReport(inspection)}
                        >
                          Download Inspection Report
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() =>
                            navigate(`/inspections/view/${inspection?.id}`)
                          }
                        >
                          View Inspection Template
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() =>
                            navigate(`/inspections/edit/${inspection?.id}`)
                          }
                        >
                          Edit Inspection Template
                        </Dropdown.Item>
                        <Dropdown.Item
                          className='text-danger'
                          onClick={() => openDeleteModal(inspection)}
                        >
                          Delete Inspection
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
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
                        {inspection?.site?.site_address?.street_address},
                        {inspection?.site?.site_address?.suburb},
                        {inspection?.site?.site_address?.state}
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
                        {inspection?.inspector?.first_name +
                          ' ' +
                          inspection?.inspector?.last_name}
                      </small>
                    </div>

                    <div className='d-flex flex-wrap gap-2 align-items-center'>
                      <div className='d-flex align-items-center flex-fill justify-content-start'>
                        <span className='text-muted me-2 d-flex justify-content-center align-items-center'>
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
                          {inspection?.inspection_date
                            ? new Date(
                                inspection?.inspection_date
                              ).toLocaleDateString()
                            : '—'}
                        </small>
                        <span className={`${styles.badge} me-2`}>
                          {/* <span className={true === true ? 'success' : 'alert'}>
                            {inspection?.status}
                          </span> */}
                          <span className={true === true ? 'success' : 'alert'}>{inspection?.status}</span>
                        </span>
                      </div>

                        <button
                          className='btn btn-primary gap-2 d-flex align-items-center text-nowrap ms-auto'
                          onClick={() =>
                            navigate(
                              `/inspections/start/${inspection?.inspection_template?.id}?inspection_id=${inspection?.id}`
                            )
                          }
                        >
                          {/* <svg
                            xmlns='http://www.w3.org/2000/svg'
                            viewBox='0 0 24 24'
                            fill='currentColor'
                            strokeWidth='2'
                            width='16'
                            height='16'
                          >
                            <path
                              fill-rule='evenodd'
                              d='M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z'
                              clip-rule='evenodd'
                            />
                          </svg> */}
                          <p>{inspection?.status === 'COMPLETED' ? 'Review Inspection' : 'Continue Inspection'}</p>
                        </button>
                      
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className='text-center py-3'>No inspections found</div>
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
              {accountType !== 'INDIVIDUAL' && accountType !== 'ORG_USER' && (
              <div className="mb-3 d-flex flex-column">
                <label className="form-label">Inspector</label>

                <select
                  className="form-control"
                  value={filters.inspector || ""}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      inspector: e.target.value,
                    }))
                  }
                >
                  <option value="">{coordinators.length > 0 ? 'Select Inspector' : 'No inspector available'}</option>

                  {coordinators.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.first_name} {user.last_name}
                    </option>
                  ))}
                </select>
              </div>
              )}
              <div className="mb-3 d-flex flex-column">
                <label htmlFor="role" className="form-label">
                  Status
                </label>
                <select
                  className="form-control"
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                >
                  <option value="">Select Status</option>
                  <option value="SCHEDULED">Scheduled</option>
                  <option value="IN-PROGRESS">In-Progress</option>
                  <option value="COMPLETED">Completed</option>
                </select>
              </div>
              <div className="row">
                <div className="col-12 col-md-6 mb-md-0">
                  <div>
                    <label className="form-label">Start Date </label>
                    <div className="position-relative">
                      <input
                        type="date"
                        className="form-control pe-5"
                        id="startDate"
                        name="startDate"
                        ref={startDateRef}
                        value={filters.startDate}
                        onChange={(e) =>
                          setFilters({ ...filters, startDate: e.target.value })
                        }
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
                        value={filters.endDate}
                        onChange={(e) =>
                          setFilters({ ...filters, endDate: e.target.value })
                        }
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
                onClick={clearFilter}
              >
                Clear filter
              </button>
              <button
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
                onClick={applyFilter}
              >
                Apply filter
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Generate Report Confirmation */}
      <div
        className="modal fade"
        id="reportGenerateConfirmation"
        tabIndex={-1}
        aria-labelledby="submitDetailLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            
            {/* Header */}
            <div className="modal-header border-0">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body text-center px-4">
              
              {/* Cross Icon */}
              <div className="mx-auto mb-3">
                <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#FEE2E2" />
                  <path
                    d="M8 8L16 16M16 8L8 16"
                    stroke="#DC2626"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Text */}
              <h5 className="fw-semibold mb-2 text-danger">
                Inspection Not Completed
              </h5>

              <p className="text-muted mb-3">
                You need to complete and submit the inspection form before you can
                generate the report.
              </p>

              <p className="text-muted mb-0">
                Once the inspection is submitted successfully, the report generation
                option will be enabled.
              </p>
            </div>

            {/* Footer */}
            <div className="modal-footer border-0 d-flex justify-content-center gap-3 pb-4">
              <button
                type="button"
                className="btn btn-outline-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Delete Permission Modal for ORG_USER */}
      <div
        className="modal fade"
        id="deletePermissionModal"
        tabIndex={-1}
        aria-labelledby="deletePermissionLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header border-0">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body text-center px-4">
              <div className="mx-auto mb-3">
                <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#FEE2E2" />
                  <path
                    d="M12 8V12M12 16H12.01"
                    stroke="#DC2626"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h5 className="fw-semibold mb-2 text-danger">
                Permission Denied
              </h5>
              <p className="text-muted mb-0">
                You do not have permission to delete this inspection. Please contact your respective organization.
              </p>
            </div>
            <div className="modal-footer border-0 d-flex justify-content-center gap-3 pb-4">
              <button
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Access Denied Modal for ORG_USER */}
      <div
        className="modal fade"
        id="accessDeniedModal"
        tabIndex={-1}
        aria-labelledby="accessDeniedLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header border-0">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body text-center px-4">
              <div className="mx-auto mb-3">
                <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#FEE2E2" />
                  <path
                    d="M12 8V12M12 16H12.01"
                    stroke="#DC2626"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h5 className="fw-semibold mb-2 text-danger">
                Access Denied
              </h5>
              <p className="text-muted mb-0">
                You cannot modify completed inspections. Please contact your organization administrator for assistance.
              </p>
            </div>
            <div className="modal-footer border-0 d-flex justify-content-center gap-3 pb-4">
              <button
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};
