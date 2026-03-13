import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import profile from '../../assets/images/profile.png'
import './header.scss'
import { Modal } from 'bootstrap'
import { useUser } from '../../context/UserContext'
import { UserService } from '@/features/user-management/services/userApis'
import { loginUser } from '@/utils/localStorage'

interface HeaderProps {
  toggleSidebar: () => void
}

export const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const currentPath = location.pathname

  const showButtons =
    currentPath === '/dashboard' || currentPath === '/analytics'

  const isDashboard = location.pathname === '/dashboard'
  const isAnalytics = location.pathname === '/analytics'
  
  const [avatarUrl, setAvatarUrl] = useState(profile)
  const { setAccountType,hasPurchasedPlan } = useUser()
  const loginUserDetail =loginUser()
  const [isSuperUser, setSuperUser] = useState(false);
  // ✅ Logout logic
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('userDetail')
    localStorage.removeItem('accountType')
    // sessionStorage.clear() // optional
    setAccountType('')
    navigate('/login')
  }

  useEffect(() => {
    setSuperUser(loginUserDetail?.is_superuser)
    const fetchUserAvatar = async () => {
      try {
        const stored = localStorage.getItem('userDetail')
        if (!stored) return

        const parsed = JSON.parse(stored)
        const userId = parsed?.id
        if (!userId) return

        const response = await UserService.getUserDetailById(userId)

        if (response?.data?.user) {
          let url = profile

          // Priority: Full URL from profile
          if (response.data.profile?.avatar) {
            url = response.data.profile.avatar
          }
          ;``

          setAvatarUrl(url)
        }
      } catch (error) {
        console.error('Failed to fetch avatar:', error)
        setAvatarUrl(profile)
      }
    }

    fetchUserAvatar()
  }, [])

  // 📝 map paths to titles
  const routeTitleMap: Record<string, string> = {
    dashboard: 'Dashboard',
    'user-list': 'User Management',
    'my-profile': 'My Profile',
    'edit-my-profile': 'My Profile',
    sites: 'Site Management',
    inspections: 'Inspection Management',
    templates: 'Template Management',
    actions: 'Action Management',
    'defect-wizards': 'Defect Wizards',
    reports: 'Report Management',
    barcodes: 'Barcode Management',
    'purchase-plan': 'Purchase Plan',
    'subscription-plan': 'Plan Management',
    roles: 'Role Management',
    users: 'User Management',
    'inspection-type': 'Inspection Type Management',
    // 'analyze-report': 'Defects Wizard',
    // 'product-report': 'Barcode Management',
    'transaction-history': 'Transaction History',
    analytics: 'Inspection Analytics',
    'login-activity': 'Login Activity',
    'billing-info':'Billing History'
  }

  // split path
  const parts = location.pathname.split('/').filter(Boolean)

  // try last part first, else fall back to first part
  const key = routeTitleMap[parts[parts.length - 1]]
    ? parts[parts.length - 1]
    : parts[0]

  const pageTitle = routeTitleMap[key] || 'Dashboard'

  const openLogoutModal = () => {
    const modalEl = document.getElementById('logoutModal')
    if (modalEl) {
      const modal = Modal.getOrCreateInstance(modalEl)
      modal.show()
    }
  }

  return (
    <>
      <div className='header-block'>
        <div className='header-inner d-flex justify-content-between align-items-center'>
          {/* Left: Hamburger + Title */}
          <div className='d-flex align-items-center gap-3 left-group'>
            <button
              className='hamburger-btn p-0'
              onClick={toggleSidebar}
              aria-label='Toggle menu'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='24'
                height='24'
                viewBox='0 0 24 24'
                className='menu-icon'
                fill='#181D27'
              >
                <path
                  d='M3 6H21'
                  stroke='#181D27'
                  strokeWidth='2'
                  strokeLinecap='round'
                />
                <path
                  d='M3 12H21'
                  stroke='#181D27'
                  strokeWidth='2'
                  strokeLinecap='round'
                />
                <path
                  d='M3 18H21'
                  stroke='#181D27'
                  strokeWidth='2'
                  strokeLinecap='round'
                />
              </svg>
            </button>
            <h3 className='header_title mb-0'>{pageTitle}</h3>
            
          </div>

          {/* Right: Actions */}
          <div className='d-flex align-items-center gap-2 right-group'>
            {/* RIGHT SIDE BUTTONS */}
            {showButtons && (isSuperUser || hasPurchasedPlan) && (
              <div className='ms-auto d-flex gap-2'>
                {!isDashboard && (
                  <button
                    className='btn btn-primary gap-2 d-flex align-items-center text-nowrap'
                    onClick={() => navigate('/dashboard')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-layout-dashboard-icon lucide-layout-dashboard"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
                    <span className='btn-text'>View Dashboard</span>
                  </button>
                )}

                {!isAnalytics && (
                  <button
                    className='btn btn-primary gap-2 d-flex align-items-center text-nowrap'
                    onClick={() => navigate('/analytics')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-chart-no-axes-combined-icon lucide-chart-no-axes-combined"><path d="M12 16v5" /><path d="M16 14v7" /><path d="M20 10v11" /><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" /><path d="M4 18v3" /><path d="M8 14v7" /></svg>
                    <span className='btn-text'>View Analytics</span>
                  </button>
                )}
              </div>
            )}
            <div className='dropdown user-chip d-flex align-items-center gap-2'>
              <a
                className='d-flex align-items-center text-decoration-none dropdown-toggle'
                href='#'
                role='button'
                id='dropdownMenuLink'
                data-bs-toggle='dropdown'
                aria-expanded='false'
              >
                <img
                  src={avatarUrl}
                  alt='Profile'
                  className='avatar rounded-circle' // Added rounded for better look
                  style={{ width: 40, height: 40, objectFit: 'cover' }} // Optional styling
                  onError={() => setAvatarUrl(profile)} // Fallback on load error
                />
              </a>

              <ul className='dropdown-menu' aria-labelledby='dropdownMenuLink'>
                <li>
                  <a
                    className='dropdown-item'
                    onClick={() => navigate('/my-profile')}
                  >
                    Profile
                  </a>
                </li>
                {/* ✅ Trigger logout modal */}
                <li>
                  <a
                    className='dropdown-item text-danger'
                    onClick={openLogoutModal}
                  >
                    Logout
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      <div
        className='modal fade'
        id='logoutModal'
        tabIndex={-1}
        aria-labelledby='logoutLabel'
        aria-hidden='true'
      >
        <div className='modal-dialog modal-dialog-centered logout-modal'>
          <div className='modal-content'>
            <div className='modal-header'>
              <h4 className='modal-title fs-5' id='exampleModalLabel'>
                Logout Confirmation
              </h4>
              <button
                type='button'
                className='btn-close'
                data-bs-dismiss='modal'
                aria-label='Close'
              ></button>
            </div>
            <div className='modal-body'>
              <div>
                <p className='m-0'>Are you sure you want to logout?</p>
              </div>
            </div>
            <div className='modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3'>
              <button
                type='button'
                className='btn btn-secondary'
                data-bs-dismiss='modal'
              >
                Cancel
              </button>
              <button
                type='button'
                className='btn btn-primary'
                onClick={handleLogout}
                data-bs-dismiss='modal'
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Plan Modal */}
      <div
        className='modal fade'
        id='addplanModal'
        tabIndex={-1}
        aria-labelledby='addplanLabel'
        aria-hidden='true'
      >
        <div className='modal-dialog modal-dialog-centered addplan-modal'>
          <div className='modal-content'>
            <div className='modal-header'>
              <h4 className='modal-title fs-5' id='exampleModalLabel'>
                Add subscription plan
              </h4>
              <button
                type='button'
                className='btn-close'
                data-bs-dismiss='modal'
                aria-label='Close'
              ></button>
            </div>
            <div className='modal-body'>
              <div>
                <div className='mb-3 d-flex flex-column'>
                  <label className='form-label'>Plan Name</label>
                  <input
                    type='text'
                    name='fullName'
                    placeholder='Enter plan name'
                    required
                  />
                </div>
                <div className='mb-3 d-flex flex-column'>
                  <label htmlFor='role' className='form-label'>
                    Plan Duration
                  </label>
                  <select className='form-control'>
                    <option value=''>Select plan duration</option>
                  </select>
                </div>
                <div className='mb-3 d-flex flex-column'>
                  <label htmlFor='role' className='form-label'>
                    Plan Price
                  </label>
                  <div className='input-group price-input overflow-hidden'>
                    <input
                      type='text'
                      className='form-control border-0 p-0'
                      placeholder='Search'
                      aria-label='Search'
                    />
                    <span className='input-group-text bg-transparent border-0 p-0'>
                      <svg
                        width='15'
                        height='15'
                        viewBox='0 0 9 15'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          d='M4.128 0.599999H5.152V14.2H4.128V0.599999ZM2.448 9.928C2.512 10.2267 2.63467 10.4987 2.816 10.744C3.008 10.9787 3.25867 11.1653 3.568 11.304C3.888 11.4427 4.26667 11.512 4.704 11.512C5.376 11.512 5.87733 11.3573 6.208 11.048C6.53867 10.728 6.704 10.3547 6.704 9.928C6.704 9.576 6.59733 9.28267 6.384 9.048C6.18133 8.81333 5.89333 8.616 5.52 8.456C5.14667 8.28533 4.72 8.12533 4.24 7.976C3.80267 7.848 3.38133 7.71467 2.976 7.576C2.57067 7.42667 2.20267 7.24533 1.872 7.032C1.552 6.808 1.296 6.52533 1.104 6.184C0.912 5.832 0.821333 5.39467 0.832 4.872C0.832 4.18933 0.992 3.61333 1.312 3.144C1.632 2.664 2.08 2.30133 2.656 2.056C3.232 1.81067 3.89333 1.688 4.64 1.688C5.26933 1.688 5.83467 1.77867 6.336 1.96C6.848 2.13067 7.28 2.38667 7.632 2.728C7.984 3.05867 8.24533 3.46933 8.416 3.96L6.672 4.536C6.608 4.30133 6.48 4.09333 6.288 3.912C6.096 3.72 5.856 3.57067 5.568 3.464C5.29067 3.35733 4.98667 3.29867 4.656 3.288C4.29333 3.27733 3.968 3.33067 3.68 3.448C3.40267 3.56533 3.17867 3.736 3.008 3.96C2.83733 4.17333 2.752 4.424 2.752 4.712C2.752 5.04267 2.848 5.304 3.04 5.496C3.232 5.67733 3.48267 5.832 3.792 5.96C4.112 6.07733 4.464 6.2 4.848 6.328C5.296 6.456 5.73867 6.60533 6.176 6.776C6.624 6.936 7.02933 7.144 7.392 7.4C7.76533 7.64533 8.064 7.96 8.288 8.344C8.512 8.728 8.624 9.208 8.624 9.784C8.624 10.4027 8.48 10.9627 8.192 11.464C7.91467 11.9653 7.488 12.3653 6.912 12.664C6.336 12.9627 5.62133 13.112 4.768 13.112C4.07467 13.112 3.44 13.0107 2.864 12.808C2.29867 12.5947 1.824 12.296 1.44 11.912C1.06667 11.5173 0.821333 11.0533 0.704 10.52L2.448 9.928Z'
                          fill='#181D27'
                          fill-opacity='0.5'
                        />
                      </svg>
                    </span>
                  </div>
                </div>
                <div className='row'>
                  <div className='col-md-4'>
                    <div className='mb-3 d-flex flex-column'>
                      <label className='form-label'>Barcode Limit</label>
                      <input
                        type='number'
                        name='fullName'
                        placeholder='Enter limit'
                        required
                      />
                    </div>
                  </div>
                  <div className='col-md-4'>
                    <div className='mb-3 d-flex flex-column'>
                      <label className='form-label'>Defect Limit</label>
                      <input
                        type='number'
                        name='fullName'
                        placeholder='Enter limit'
                        required
                      />
                    </div>
                  </div>
                  <div className='col-md-4'>
                    <div className='mb-3 d-flex flex-column'>
                      <label className='form-label'>Token limit</label>
                      <input
                        type='number'
                        name='fullName'
                        placeholder='Enter limit'
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className='mb-3 d-flex flex-column'>
                  <label className='form-label'>Description</label>
                  <input
                    type='text'
                    name='fullName'
                    placeholder='Enter description'
                    required
                  />
                </div>
                <div className='mb-3 d-flex flex-column'>
                  <label htmlFor='role' className='form-label'>
                    Select Status
                  </label>
                  <select className='form-control'>
                    <option value=''>Select status</option>
                  </select>
                </div>
              </div>
            </div>
            <div className='modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3'>
              <button
                type='button'
                className='btn btn-primary'
                onClick={handleLogout}
                data-bs-dismiss='modal'
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
