import type { SelectChangeEvent } from '@mui/material'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from 'bootstrap'
import styles from '../../../assets/styles/table.module.scss'
import { showToast } from '../../../utils/toastr/ToastNotification'
import Pagination from '../../../components/pagination/pagination'
import { ActionService } from '../services/actionsAPIs'
import { UserService } from '../../user-management/services/userApis'
import { SiteService } from '../../site-management/services/siteApis'
import { toTitleCase } from '../../../components/helper/titleCase'
import Tippy from '@tippyjs/react'
import cardStyles from '../../../assets/styles/card.module.scss'
import Dropdown from 'react-bootstrap/Dropdown'
import ShareModal from '@/components/ShareModal'
import { useSearchParams } from 'react-router-dom'
import { useUser } from '../../../context/UserContext'

export const ActionManagement = () => {
  const navigate = useNavigate();
  const { accountType } = useUser()
  const [searchParams] = useSearchParams();
  const startDateRef = useRef<HTMLInputElement>(null);
  const endDateRef = useRef<HTMLInputElement>(null);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [page, setPage] = useState(0); // zero-based index
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [totalRecords, setTotalRecords] = useState(0);
  const [search, setSearch] = useState("");

  const [selectedAction, setSelectedAction] = useState<any>(null);

  const [actions, setActions] = useState<any | null>([]);

  const [deleteActionId, setDeleteActionId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assignees, setAssignees] = useState<string[]>([]);
  const [siteAddress, setSiteAddress] = useState("");
  const [selectedActionId, setSelectedActionId] = useState("");

  const [users, setUsers] = useState<any[]>([]);
  const [sites, setSites] = useState<any[]>([]);

  const [templateId, setTemplateId] = useState('')
  const [inspectionId, setInspectionId] = useState('')

  const [showModal, setShowModal] = useState(false)
  const [activeShare, setActiveShare] = useState<string | null>(null);

  const [filters, setFilters] = useState({
  status: "",
  });

useEffect(() => {
  const statusFromUrl = searchParams.get('status');
  if (statusFromUrl) {
    setFilters(prev => ({ ...prev, status: statusFromUrl }));
  }
}, [searchParams]);

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0); // reset to first page when changing rows per page
  };

  const handleEditActionOpen = (actionData: any) => {
    setTitle(actionData.action_title || "");
    setDescription(actionData.description || "");
    setPriority(actionData.priority || "");
    setStatus(actionData.status || "");
    setDueDate(actionData.due_date || "");

    setAssignees(actionData.assignees ? actionData.assignees.split(",") : []);

    setSiteAddress(actionData.site_address || "");
    setSelectedActionId(actionData.id); // Needed for update
  };

  const validateForm = () => {
    const newErrors: any = {};

    if (!title.trim()) newErrors.title = "Action title is required";
    if (!description.trim()) newErrors.description = "Description is required";
    if (!priority) newErrors.priority = "Priority is required";
    if (!status) newErrors.status = "Status is required";
    if (!dueDate) newErrors.dueDate = "Due date is required";
    if (!assignees.length) newErrors.assignees = "Select at least one assignee";
    if (!siteAddress) newErrors.siteAddress = "Site address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Fetch users
  const fetchUsers = async () => {
    try {
      const response = await UserService.getUsers(
        {
          page: 1,
          page_size: '',
          search: '',
          account_type: '',
          is_active: '',
          created_date_from: '',
          created_date_to: ''
        },
        ''
      )
      console.log(response, 'response____')

      if (response?.data?.results) {
        setUsers(response.data.results);
      }
    } catch (err: any) {
      console.log(err, 'error___')

      showToast('error', err.message || 'Failed to fetch users')
    }
  };

  // ✅ Fetch sites
  const getAllSites = async () => {
    try {
      const response = await SiteService.getSites({
        page: 1,
        page_size: 100,
        search: "",
      });

      if (response?.data?.results) {
        setSites(response.data.results);
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message || err.message || "Failed to fetch sites";
      showToast("error", errorMsg);
    }
  };

  useEffect(() => {
    fetchUsers();
    getAllSites();
  }, []);



  const getActions = async (
    pageNum: number = page,
    pageSize: number = rowsPerPage,
    searchParam: string = search
  ) => {
    try {
      const response = await ActionService.getActions({
        page: searchParam?'':pageNum + 1, // if API is 1-based
        page_size: searchParam?'':pageSize,
        search: searchParam,
        status: filters.status,
      });

      if (response?.status === 200) {
        setActions(response?.data?.results);
        setTotalRecords(response?.data?.count || 0);
      } else {
        showToast("error", response?.message || "Failed to fetch actions");
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message || err.message || "Failed to fetch actions";
      console.error("❌ Fetch error:", errorMsg);
      showToast("error", errorMsg);
    }
  };




  // Fetch listings on mount

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      getActions(page, rowsPerPage, search);
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [page, rowsPerPage, search,filters.status]);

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

  const openDeleteModal = (inspectionId: string) => {
    setDeleteActionId(inspectionId);

    const modalEl = document.getElementById("deleteModal");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  };

  // ✅ Delete Inspection
  const handleDelete = async () => {
    if (!deleteActionId) return;
    try {
      const response = await ActionService.deleteAction(deleteActionId);

      if (response?.data) {
        showToast(
          "success",
          response?.message || "Action deleted successfully"
        );
        getActions(page);

        const modalEl = document.getElementById("deleteModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
        }
        setDeleteActionId(null);
      } else {
        showToast("error", response?.message || "Failed to delete Action");
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Delete inspection failed";
      console.error("❌ Delete error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  const openViewModal = async (actionId: string) => {
    try {
      const response = await ActionService.getActionDetailById(actionId);
      if (response?.status === 200) {
        setTemplateId(response?.data?.inspection_details?.template_id);
        setInspectionId(response?.data?.inspection_details?.id);

        setSelectedAction(response?.data);
        // open Bootstrap modal
        const modalEl = document.getElementById("viewActionModal");
        if (modalEl) {
          const modal = new Modal(modalEl);
          modal.show();
        }
      } else {
        showToast(
          "error",
          response?.message || "Failed to fetch action details"
        );
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Fetch action details failed";
      console.error("❌ Action details error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  const openEditModal = async (actionId: string) => {
    try {
      const response = await ActionService.getActionDetailById(actionId);

      if (response?.status === 200) {
        const actionData = response?.data;
        setSelectedAction(actionData);

        // ✅ Patch form fields instantly
        handleEditActionOpen(actionData);

        // ✅ Open Bootstrap modal
        const modalEl = document.getElementById("editActionModal");
        if (modalEl) {
          const modal = new Modal(modalEl);
          modal.show();
        }
      } else {
        showToast(
          "error",
          response?.message || "Failed to fetch action details"
        );
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Fetch action details failed";
      console.error("❌ Action details error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  // ✅ Handle submit
  const handleActionUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      action_title: title,
      description,
      priority,
      status,
      due_date: dueDate,
      assignees: assignees.join(","), // API requires string
      site_address: siteAddress,
    };
    try {
      const response = await ActionService.updateAction(
        selectedActionId,
        payload
      );
      if (response?.status == 200) {
        showToast("success", "Action updated successfully");
        // Reset form
        setTitle("");
        setDescription("");
        setPriority("");
        setStatus("");
        setDueDate("");
        setAssignees([]);
        setSiteAddress("");
        setErrors({});

        const modalEl = document.getElementById("editActionModal");
        if (modalEl) {
          const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
          modal.hide();
          modalEl.addEventListener("hidden.bs.modal", () => modal.dispose(), {
            once: true,
          });
        }
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Failed to create action";
      showToast("error", errorMsg);
    }
  };

  const navigateToInspectionDetail = () => {
    const modalEl = document.getElementById("viewActionModal");
    if (modalEl) {
      const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
      modal.hide();
    }
    // ✅ Navigate to inspection details page
    navigate(`/inspections/start/${templateId}?inspection_id=${inspectionId}`)
  }

  const handleOpenShareMenu = (data) => {
    setActiveShare(data.id);
    setShowModal(true);

  }

  return (
    <>
      <div className="my-profile">
        <div className="sticky-top bg-white" style={{ zIndex: "1" }}>
          <div className="page-head d-flex justify-content-between align-items-center gap-3 flex-wrap">
           <h4 className="page-title">Actions Listing</h4>
            <div className="d-flex width-full gap-2">
              <div
                className="input-group overflow-hidden"
                id="menu-search-action"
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
        </div>

        <div
          className={`d-none d-md-block table-responsive ${styles.customtTable}`}
        >
          <table className='table'>
            <thead>
              <tr>
                <th scope="col">Action Title</th>
                <th scope="col">Inspection</th>
                <th scope="col">Due Date</th>
                <th scope="col">Created By</th>
                <th scope="col">Assignee</th>
                <th scope="col">Priority</th>
                <th scope="col">Status</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {actions?.length > 0 ? (
                actions?.map((action: any) => (
                  <tr>
                    <td>{toTitleCase(action?.action_title)}</td>
                    <td>{action?.inspection_details?.title}</td>

                    <td>
                      {action?.due_date
                        ? new Date(action?.due_date).toLocaleDateString()
                        : "—"}
                    </td>
                    <td>{toTitleCase(action?.added_by_name)}</td>
                    <td>{toTitleCase(action?.assignee_name)}</td>
                    <td>
                      <span className={true === true ? "success" : "alert"}>
                        {action?.priority}
                      </span>
                    </td>
                    <td>
                      <span className={true === true ? "success" : "alert"}>
                        {action?.status}
                      </span>
                    </td>

                    <td>
                      <div className="d-flex gap-2">
                        {/* View Action */}
                        <Tippy content="View Action">
                          <button
                            className="btn p-0"
                            id="menu-view-action"
                            onClick={() => openViewModal(action?.id)}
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

                        {/* Edit Action */}
                        <Tippy content="Edit Action">
                          <button
                            className="btn p-0"
                            id="menu-edit-action"
                            onClick={() => openEditModal(action?.id)}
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

                        {/* Share Action */}
                        <Tippy content="Share Action">
                        <div className={`d-flex justify-content-end gap-2 ${styles.cardFooter}`}
                        style={{ marginTop: '3px'}}>
                          {/* Existing Footer Icon */}
                          <a onClick={() => handleOpenShareMenu(action)} >
                            <svg
                              width='18'
                              height='18'
                              viewBox='0 0 18 18'
                              fill='none'
                              xmlns='http://www.w3.org/2000/svg'
                            >
                              <path
                                d='M17.3859 6.04755L13.3114 1.97298C12.9752 1.63678 12.6341 1.46631 12.2978 1.46631C11.8361 1.46631 11.2969 1.81752 11.2969 2.80734V4.19454C8.33657 4.32356 5.57205 5.53761 3.46352 7.64604C1.23026 9.87913 0.000246119 12.8483 2.55937e-08 16.0065C-3.44424e-05 16.1171 0.0347465 16.225 0.0994171 16.3148C0.164088 16.4046 0.25537 16.4718 0.360337 16.5068C0.465303 16.5419 0.578633 16.543 0.684278 16.51C0.789922 16.4771 0.882525 16.4118 0.948973 16.3233C3.43863 13.0093 7.18703 11.0508 11.2969 10.8961V12.2619C11.2969 13.2517 11.8361 13.6029 12.2978 13.603H12.2978C12.6341 13.603 12.9752 13.4325 13.3114 13.0963L17.3859 9.0217C17.7819 8.62577 18 8.09766 18 7.53466C18 6.97164 17.7819 6.44352 17.3859 6.04755ZM16.6402 8.27593L12.5656 12.3506C12.4874 12.4287 12.4227 12.4781 12.375 12.5081C12.3624 12.4531 12.3516 12.3724 12.3516 12.2619V10.3589C12.3516 10.0677 12.1154 9.83156 11.8242 9.83156C9.48115 9.83156 7.24222 10.3684 5.16973 11.4271C3.68191 12.1871 2.32186 13.2103 1.17011 14.4287C1.9363 9.23623 6.42231 5.23777 11.8242 5.23777C12.1154 5.23777 12.3516 5.00166 12.3516 4.71042V2.80734C12.3516 2.69685 12.3624 2.61616 12.3749 2.56125C12.4227 2.59124 12.4874 2.6406 12.5656 2.71875L16.6402 6.79336C16.837 6.99013 16.9453 7.25338 16.9453 7.53466C16.9453 7.81591 16.837 8.07916 16.6402 8.27593Z'
                                fill='#565C66'
                              />
                            </svg>
                          </a>
                        </div>
                        </Tippy>

                        {/* Delete Action */}
                        <Tippy content="Delete Action">
                          <button
                            className="btn p-0"
                            id="menu-delete-action"
                            onClick={() => openDeleteModal(action?.id)}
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
                  <td colSpan={9} className="text-center">
                    No actions found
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
        {/* share modal */}
        <ShareModal
          show={showModal}
          onClose={() => setShowModal(false)}
          pageUrl={null}
          type="action-report"
          object_id={activeShare}
        />

        {/* Table card view */}
        <div className={`row d-block d-md-none ${cardStyles.tableCard}`}>
          {actions?.length > 0 ? (
            actions?.map((action: any, idx: number) => (
              <div key={action?.id ?? idx} className='col-12 col-md-6'>
                <div className='border-blk mb-0 table-card-view '>
                 <div className='d-flex justify-content-between align-items-center gap-2'>
                    <p className={`${styles.tableTitle} mb-0 table-card-title text-truncate`}>
                      {toTitleCase(action?.action_title)}
                    </p>
                    <Dropdown align='end' className='no-arrow'>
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
                          onClick={() => openViewModal(action?.id)}
                        >
                          View Action
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => openEditModal(action?.id)}
                        >
                          Edit Action
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => handleOpenShareMenu(action)}
                        >
                          Share Action
                        </Dropdown.Item>
                        <Dropdown.Item
                          className='text-danger'
                          onClick={() => openDeleteModal(action?.id)}
                        >
                          Delete Action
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
                        {action?.inspection_details?.title}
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
                        {toTitleCase(action?.assignee_name)}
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
                          {action?.due_date
                            ? new Date(action?.due_date).toLocaleDateString()
                            : '—'}
                        </small>
                        <span className={`${styles.badge} me-2`}>
                          {/* <span className={true === true ? 'success' : 'alert'}>
                            {action?.status}
                          </span> */}
                          <span className='success'>{action?.status}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className='text-center py-3'>No actions found</div>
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
                <label htmlFor="action" className="form-label">
                  Inspector
                </label>
                <select className="form-control">
                  <option value="">Select Inspecter</option>
                </select>
              </div>
              <div className="mb-3 d-flex flex-column">
                <label htmlFor="action" className="form-label">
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

      {/* Action Modal View*/}
      <div
        className="modal fade"
        id="viewActionModal"
        tabIndex={-1}
        aria-labelledby="viewactionLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered viewaction-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title fs-5" id="exampleModalLabel">
                View Action
              </h4>
              <a
                onClick={() => navigateToInspectionDetail()}
                style={{
                  color: "var(--text-primary)",
                  textDecoration: "underline",
                  cursor: "pointer",
                }}
              >
                View Details
              </a>
            </div>
            <div className="modal-body">
              <div>
                {/* Image Display */}
                <div className="mb-3 d-flex flex-column">
                <label className="form-label">Action Image</label>
                  {selectedAction?.image ? (
                    <img 
                      src={selectedAction.image} 
                      alt="Action" 
                      style={{ maxWidth: '100%', maxHeight: '150px', objectFit: 'contain',cursor: 'pointer'  }}
                      onClick={() => window.open(selectedAction.image, '_blank')}
                    />
                  ) : (
                    <p className="text-muted">No image available</p>
                  )}
                </div>
                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Action Title</label>
                  <p className="action-text">{selectedAction?.action_title}</p>
                </div>
                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Description</label>
                  <p className="action-text">{selectedAction?.description}</p>
                </div>
                <div className="row mb-3">
                  <div className="col-3">
                    <label htmlFor="">Priority</label>
                  </div>
                  <div className="col-9">
                    <p className="action-text d-flex gap-2 align-items-center">
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          width="12"
                          height="12"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
                          />
                        </svg>
                      </span>
                      {selectedAction?.priority}
                    </p>
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-3">
                    <label htmlFor="">Status</label>
                  </div>
                  <div className="col-9">
                    <p className="action-text d-flex gap-2 align-items-center">
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          width="12"
                          height="12"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                          />
                        </svg>
                      </span>
                      {selectedAction?.status}
                    </p>
                  </div>
                </div>
                <div className=" row mb-3">
                  <div className="col-3">
                    <label htmlFor="">Due Date</label>
                  </div>
                  <div className="col-9">
                    <p className="action-text d-flex gap-2 align-items-center">
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          width="12"
                          height="12"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                          />
                        </svg>
                      </span>
                      {selectedAction?.due_date
                        ? new Date(
                          selectedAction?.due_date
                        ).toLocaleDateString()
                        : '—'}
                    </p>
                  </div>
                </div>
                <div className=" row mb-3">
                  <div className="col-3">
                    <label htmlFor="">Assignees</label>
                  </div>
                  <div className="col-9">
                    <p className="action-text d-flex gap-2 align-items-center">
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          width="12"
                          height="12"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                          />
                        </svg>
                      </span>
                      {selectedAction?.assignee_name}
                    </p>
                  </div>
                </div>
                <div className=" row">
                  <div className="col-3">
                    <label htmlFor="">Site Address</label>
                  </div>
                  <div className="col-9">
                    <p className="action-text d-flex gap-2 align-items-center">
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          width="12"
                          height="12"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                          />
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                          />
                        </svg>
                      </span>
                      {
                        selectedAction?.site_address_details?.site_address
                          ?.street_address
                      }
                      {
                        selectedAction?.site_address_details?.site_address
                          ?.suburb
                      }
                      ,
                      {
                        selectedAction?.site_address_details?.site_address
                          ?.state
                      }
                      ,
                      {
                        selectedAction?.site_address_details?.site_address
                          ?.postcode
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3">
              <button
                type="button"
                className="btn btn-secondary"
                // onClick={handleLogout}
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Action Modal Edit */}
      <div
        className="modal fade"
        id="editActionModal"
        tabIndex={-1}
        aria-labelledby="editActionLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered viewaction-modal">
          <div className="modal-content">
            <form onSubmit={handleActionUpdate}>
              <div className="modal-header">
                <h4 className="modal-title fs-5" id="exampleModalLabel">
                  Edit Action
                </h4>
              </div>

              <div className="modal-body">
                 {/* Image Display */}
                <div className="mb-3 d-flex flex-column">
                <label className="form-label">Action Image</label>
                  {selectedAction?.image ? (
                    <img 
                      src={selectedAction.image} 
                      alt="Action" 
                      style={{ maxWidth: '100%', maxHeight: '150px', objectFit: 'contain',cursor: 'pointer' }}
                      onClick={() => window.open(selectedAction.image, '_blank')}
                    />
                  ) : (
                    <p className="text-muted">No image available</p>
                  )}
                </div>
                {/* Title */}
                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Action Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter action title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                  {errors.title && (
                    <small className="text-danger">{errors.title}</small>
                  )}
                </div>

                {/* Description */}
                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    placeholder="Description here..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                  {errors.description && (
                    <small className="text-danger">{errors.description}</small>
                  )}
                </div>

                {/* Priority */}
                <div className="row mb-3">
                  <div className="col-3">
                    <label>Priority</label>
                  </div>
                  <div className="col-9">
                    <select
                      className="form-control"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      required
                    >
                      <option value="">Select priority</option>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                    {errors.priority && (
                      <small className="text-danger">{errors.priority}</small>
                    )}
                  </div>
                </div>

                {/* Status */}
                <div className="row mb-3">
                  <div className="col-3">
                    <label>Status</label>
                  </div>
                  <div className="col-9">
                    <select
                      className="form-control"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      required
                    >
                      <option value="">Select status</option>
                      <option value="Pending">Pending</option>
                      <option value="In-progress">In-progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                    {errors.status && (
                      <small className="text-danger">{errors.status}</small>
                    )}
                  </div>
                </div>

                {/* Due Date */}
                <div className="row mb-3">
                  <div className="col-3">
                    <label>Due Date</label>
                  </div>
                  <div className="col-9">
                    <input
                      type="date"
                      className="form-control"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      required
                    />
                    {errors.dueDate && (
                      <small className="text-danger">{errors.dueDate}</small>
                    )}
                  </div>
                </div>

                {/* Assignees Multi-select */}
                {accountType === 'ORGANIZATION' && (
                <div className="row mb-3">
                  <div className="col-3">
                    <label>Assignees</label>
                  </div>
                  <div className="col-9">
                    <select
                      className="form-control"
                      value={assignees}
                      onChange={(e) =>
                        setAssignees(
                          Array.from(
                            e.target.selectedOptions,
                            (opt) => opt.value
                          )
                        )
                      }
                      required
                    >
                      <option value="">Select assignee</option>
                      {users.map((user: any) => (
                        <option key={user.id} value={user.id}>
                          {user.first_name} {user.last_name}
                        </option>
                      ))}
                    </select>
                    {errors.assignees && (
                      <small className="text-danger">{errors.assignees}</small>
                    )}
                  </div>
                </div>
                )}

                {/* Site Address Dropdown */}
                <div className="row mb-3">
                  <div className="col-3">
                    <label>Site Address</label>
                  </div>
                  <div className="col-9">
                    <select
                      className="form-control"
                      value={siteAddress}
                      onChange={(e) => setSiteAddress(e.target.value)}
                      required
                    >
                      <option value="">Select site address</option>
                      {sites.map((site: any) => (
                        <option key={site.id} value={site.id}>
                          {site?.site_address?.street_address}
                          {site?.site_address?.suburb},
                          {site?.site_address?.state},
                          {site?.site_address?.postcode}
                        </option>
                      ))}
                    </select>
                    {errors.siteAddress && (
                      <small className="text-danger">
                        {errors.siteAddress}
                      </small>
                    )}
                  </div>
                </div>
              </div>

              <div className="modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3 bt">
                <button type="submit" className="btn btn-primary">
                  Update
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
