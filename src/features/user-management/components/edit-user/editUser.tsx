import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { RoleService } from '../../../master/role-management/services/roleApis'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import { UserService } from '../../services/userApis'

export const EditUser = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [roles, setRoles] = useState<any[]>([])
  const [errors, setErrors] = useState<any>({})

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    is_active: 'true',
    accountType: '',
    activePlanName:''
  })

  // ✅ Fetch Roles
  const fetchRoles = async () => {
    try {
      const response = await RoleService.getRoles({
        page: 1,
        page_size: 100,
        search: ''
      })

      if (response?.data?.results) {
        setRoles(response?.data?.results)
      } else {
        showToast('error', 'Failed to fetch roles')
      }
    } catch (error: any) {
      showToast(
        'error',
        error?.response?.data?.message || 'Failed to fetch roles'
      )
    }
  }

  // ✅ Fetch User by ID
  const getUserDetailByID = async () => {
    try {
      const response = await UserService.getUserDetailById(id)

      if (response?.data?.user) {
        const u = response.data.user
        // find role id from roles list
        const roleObj = roles.find(r => r.name === u.role)

        setFormData({
          fullName: `${u.first_name || ''} ${u.last_name || ''}`.trim(),
          email: u.email || '',
          phone: u.profile?.phone || '',
          role: roleObj ? roleObj.id : '', // 👈 store id here
          is_active: u.is_active ? 'true' : 'false',
          accountType: u.account_type,
          activePlanName:u.active_plan?.plan_name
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
    fetchRoles()
  }, [])

  useEffect(() => {
    if (roles.length > 0) {
      getUserDetailByID()
    }
  }, [roles, id])

  // ✅ Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })

    // clear the error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev: any) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  // ✅ Validate fields
  const validate = () => {
    const newErrors: any = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = 'Invalid email'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.role.trim()) newErrors.role = 'Role is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ✅ Submit
  const handleUpdate = async () => {
    if (!validate()) return

    const [first_name, ...lastParts] = formData.fullName.trim().split(' ')
    const last_name = lastParts.join(' ')

    const payload = new FormData()

    payload.append('email', formData.email)
    payload.append('first_name', first_name) // or first_name variable if defined
    payload.append('last_name', last_name) // or last_name variable if defined
    payload.append(
      'is_active',
      formData.is_active === 'true' ? 'True' : 'False'
    ) // FormData stores strings
    payload.append('username', formData.email)
    payload.append('role', formData.role)

    // For nested objects, you can stringify them
    payload.append('phone', formData.phone)

    try {
      const response = await UserService.updateUser(id, payload)

      if (response) {
        showToast('success', 'User detail updated successfully')
      } else {
        showToast('error', 'Failed to update user')
      }
    } catch (error: any) {
      showToast('error', error?.response?.data?.message || 'Update user failed')
    }
  }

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
        <p className='page-title'>Edit User</p>
      </div>

      <div className='row'>
        <div className='col-12 col-md-4'>
          <div className='mb-3'>
            <label>Full Name</label>
            <input
              name='fullName'
              value={formData.fullName}
              onChange={handleChange}
              className='form-control'
            />
            {errors.fullName && (
              <small className='text-danger'>{errors.fullName}</small>
            )}
          </div>
        </div>
        <div className='col-12 col-md-4'>
          <div className='mb-3'>
            <label>Email</label>
            <input
              name='email'
              value={formData.email}
              onChange={handleChange}
              className='form-control'
              disabled
            />
            {errors.email && (
              <small className='text-danger'>{errors.email}</small>
            )}
          </div>
        </div>
        <div className='col-12 col-md-4'>
          <div className='mb-3'>
            <label>Phone</label>
            <input
              name='phone'
              value={formData.phone}
              onChange={handleChange}
              className='form-control'
            />
            {errors.phone && (
              <small className='text-danger'>{errors.phone}</small>
            )}
          </div>
        </div>
        <div className='col-12 col-md-4'>
          <div className='mb-3'>
            <label>Role</label>
            <select
              name='role'
              value={formData.role}
              onChange={handleChange}
              className='form-control'
            >
              <option value=''>Select role</option>
              {roles.map(r => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
            {errors.role && (
              <small className='text-danger'>{errors.role}</small>
            )}
          </div>
        </div>
        <div className='col-12 col-md-4'>
          <div className='mb-3'>
            <label>Status</label>
            <select
              name='is_active'
              value={formData.is_active}
              onChange={handleChange}
              className='form-control'
            >
              <option value='true'>Active</option>
              <option value='false'>Inactive</option>
            </select>
          </div>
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
      </div>
      <button className='btn btn-primary' onClick={handleUpdate}>
        Save
      </button>
    </div>
  )
}
