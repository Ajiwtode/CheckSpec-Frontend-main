import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import { UserService } from '../../services/userApis'

export const ViewUser = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    is_active: 'true',
    accountType: '',
    activePlanName: '',
    orgName:''
  })

  const getUserDetailByID = async (id: any) => {
    try {
      const response = await UserService.getUserDetailById(id)
      if (response?.data?.user) {
        const u = response.data.user

        setFormData({
          fullName: `${u.first_name || ''} ${u.last_name || ''}`.trim(),
          email: u.email || '',
          phone: u.profile?.phone || '',
          role: u.role || '',
          is_active: u.is_active ? 'true' : 'false',
          accountType: u.account_type,
          activePlanName: u.active_plan?.plan_name,
          orgName:`${u.created_by?.first_name || ''} ${u.created_by?.last_name || ''}`.trim(),
        })
      } else {
        showToast('error', 'Failed to fetch user detail')
      }
    } catch (error: any) {
      showToast(
        'error',
        error?.response?.data?.message || 'Failed to fetch user detail'
      )
    }
  }

  useEffect(() => {
    getUserDetailByID(id)
  }, [id])

  return (
    <div className='addsite'>
      <div className='page-head border-bottom pb-3 d-flex align-items-center gap-3 flex-wrap'>
        <button
          className='btn btn-secondary back-btn'
          onClick={() => navigate(-1)}
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='14'
            height='14'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth='2'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M10 19l-7-7m0 0l7-7m-7 7h18'
            />
          </svg>
        </button>
        <p className='page-title'>View User</p>
      </div>
      <div className='row'>
        <div className='col-12 col-md-4 mb-3'>
          <label className='form-label'>Full Name</label>
          <input
            type='text'
            className='form-control'
            value={formData.fullName}
            disabled
          />
        </div>

        <div className='col-12 col-md-4 mb-3'>
          <label className='form-label'>Email</label>
          <input
            type='email'
            className='form-control'
            value={formData.email}
            disabled
          />
        </div>

        <div className='col-12 col-md-4 mb-3'>
          <label className='form-label'>Phone</label>
          <input
            type='text'
            className='form-control'
            value={formData.phone}
            disabled
          />
        </div>

        <div className='col-12 col-md-4 mb-3'>
          <label className='form-label'>Role</label>
          <input
            type='text'
            className='form-control'
            value={formData.role}
            disabled
          />
        </div>

        <div className='col-12 col-md-4 mb-3'>
          <label className='form-label'>Status</label>
          <select className='form-control' value={formData.is_active} disabled>
            <option value='true'>Active</option>
            <option value='false'>Inactive</option>
          </select>
        </div>

        {/* Active Plan */}
        {formData?.accountType === 'INDIVIDUAL' && (
          <div className='col-12 col-md-4 mb-3'>
            <label className='form-label'>Current Plan</label>
            <input
              type='text'
              className='form-control'
              value={formData.activePlanName}
              disabled
            />
          </div>
        )}

        {/* Active Plan */}
        {formData?.accountType === 'ORG_USER' && (
          <div className='col-12 col-md-4 mb-3'>
            <label className='form-label'>Organization name</label>
            <input
              type='text'
              className='form-control'
              value={formData.orgName}
              disabled
            />
          </div>
        )}
      </div>
    </div>
  )
}
