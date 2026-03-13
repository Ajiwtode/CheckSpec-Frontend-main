// src/features/auth/components/signup/signup.tsx
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import logo from '../../../../assets/images/Logo.svg'
import styles from '../../../../assets/styles/auth.module.scss'
import { RoleService } from '../../../master/role-management/services/roleApis'
import { AuthService } from '../../../auth/services/authApi'
import { UserService } from '../../services/userApis'

export const CreateUserPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [roleList, setRoles] = useState<any[]>([]) // API will give array
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const navigate = useNavigate()
  // const pageSize = 5

  // ✅ Fetch Roles from API
  const fetchRoles = async () => {
    try {
      const response = await RoleService.getRoles({
        page: 1,
        page_size: '',
        search: ''
      })

      if (response?.data) {
        const activeRoles = response.data.results.filter((role: any) => role.is_active === true)
        setRoles(activeRoles) // expecting [{id:1,name:"inspector"}]  
      } else {
        showToast('error', response?.message || 'Failed to fetch roles')
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch roles'
      console.error('❌ Fetch error:', errorMsg)
      showToast('error', errorMsg)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      const response = await UserService.createUserForEnterprise({ name, email, role })

      if (response?.data) {
        showToast('success', response?.message || 'Signup successful')
        navigate('/users')
      } else {
        showToast('error', response?.message || 'Signup failed')
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message || error.message || 'Signup failed'
      console.error('❌ Signup error:', errorMsg)
      showToast('error', errorMsg)
    }
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!role) {
      newErrors.role = 'Please select a role'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  useEffect(() => {
    fetchRoles()
  }, [])

  return (
    <div className='addsite'>
      <div className='page-head border-bottom pb-3 d-flex align-items-center gap-3 flex-wrap'>
        {' '}
        <button
          className='btn btn-secondary back-btn'
          onClick={() => navigate(-1)}
        >
          {' '}
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='14'
            height='14'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            stroke-width='2'
          >
            {' '}
            <path
              stroke-linecap='round'
              stroke-linejoin='round'
              d='M10 19l-7-7m0 0l7-7m-7 7h18'
            />{' '}
          </svg>{' '}
        </button>{' '}
        <p className='page-title'>Add New User</p>{' '}
      </div>

      <form onSubmit={handleSignup} className='mb-4'>
        <div className='row'>
          {/* Name */}
          <div className='col-12 col-md-4'>
            <label htmlFor='name' className='form-label'>
              Name
            </label>
            <input
              type='text'
              placeholder='Enter Full Name'
              value={name}
              onChange={e => {
                setName(e.target.value)
                if (errors.name) {
                  setErrors(prev => {
                    const newErr = { ...prev }
                    delete newErr.name
                    return newErr
                  })
                }
              }}
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            />
          </div>

          {/* Email */}
          <div className='col-12 col-md-4'>
            <label htmlFor='email' className='form-label'>
              Email
            </label>
            <input
              type='email'
              value={email}
              placeholder='Enter Email'
              onChange={e => {
                const val = e.target.value
                setEmail(val)

                // live validation for email format
                if (val.trim() === '') {
                  setErrors(prev => ({
                    ...prev,
                    email: 'Email is required'
                  }))
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                  setErrors(prev => ({
                    ...prev,
                    email: 'Enter a valid email address'
                  }))
                } else {
                  setErrors(prev => {
                    const newErr = { ...prev }
                    delete newErr.email
                    return newErr
                  })
                }
              }}
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            />

            {errors.email && (
              <div className='invalid-feedback'>{errors.email}</div>
            )}
          </div>

          {/* Role */}
          <div className='col-12 col-md-4'>
            <label htmlFor='role' className='form-label'>
              Role
            </label>
            <select
              className={`form-control ${errors.role ? 'is-invalid' : ''}`}
              value={role}
              onChange={e => {
                setRole(e.target.value)
                if (errors.role) {
                  setErrors(prev => {
                    const newErr = { ...prev }
                    delete newErr.role
                    return newErr
                  })
                }
              }}
            >
              <option value=''>{roleList.length === 0 ? 'No roles available' : 'Select Role'}</option>
              {roleList.map((r: any) => (
                <option key={r.id} value={r.id}>
                  {r.name.charAt(0).toUpperCase() + r.name.slice(1)}
                </option>
              ))}
            </select>
            {errors.role && (
              <div className='invalid-feedback'>{errors.role}</div>
            )}
          </div>
        </div>
        {/* Submit */}
        <div className='d-flex justify-content-end mt-3'>
          <button
            type='submit'
            className='btn btn-primary d-flex align-items-center gap-2'
          >
            Create New User
          </button>
        </div>
      </form>
    </div>
  )

  return (
    <div className='container-fluid min-vh-100 p-0 d-flex align-items-center justify-content-center'>
      <div className='row w-100 min-vh-100'>
        {/* Left Banner */}
        <div
          className={`col-12 col-md-6 align-items-center justify-content-start position-relative ${styles.loginBanner}`}
        ></div>

        {/* Right Form Section */}
        <div className='col-12 col-md-6'>
          <div className='row h-100 d-flex align-items-center justify-content-center'>
            <div className='col-12 col-md-8 p-4'>
              <div className={`text-center ${styles.loginTop}`}>
                <img
                  src={logo}
                  alt='CheckSpec Logo'
                  style={{ maxWidth: '150px' }}
                  className='mb-3'
                />
                <div className='mt-3'>
                  <h3>Sign Up to get started</h3>
                  <p className='mb-0'>
                    Manage sites, inspections, and reports seamlessly with our
                    CRM.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSignup} className='mb-4'>
                {/* Name */}
                <div className='mb-3 d-flex flex-column'>
                  <label htmlFor='name' className='form-label'>
                    Name
                  </label>
                  <input
                    type='text'
                    placeholder='Enter Full Name'
                    value={name}
                    onChange={e => {
                      setName(e.target.value)
                      if (errors.name) {
                        setErrors(prev => {
                          const newErr = { ...prev }
                          delete newErr.name
                          return newErr
                        })
                      }
                    }}
                    className={`form-control ${
                      errors.name ? 'is-invalid' : ''
                    }`}
                  />
                </div>

                {/* Email */}
                <div className='mb-3 d-flex flex-column'>
                  <label htmlFor='email' className='form-label'>
                    Email
                  </label>
                  <input
                    type='email'
                    value={email}
                    placeholder='Enter Email'
                    onChange={e => {
                      const val = e.target.value
                      setEmail(val)

                      // live validation for email format
                      if (val.trim() === '') {
                        setErrors(prev => ({
                          ...prev,
                          email: 'Email is required'
                        }))
                      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                        setErrors(prev => ({
                          ...prev,
                          email: 'Enter a valid email address'
                        }))
                      } else {
                        setErrors(prev => {
                          const newErr = { ...prev }
                          delete newErr.email
                          return newErr
                        })
                      }
                    }}
                    className={`form-control ${
                      errors.email ? 'is-invalid' : ''
                    }`}
                  />

                  {errors.email && (
                    <div className='invalid-feedback'>{errors.email}</div>
                  )}
                </div>

                {/* Role */}
                <div className='mb-3 d-flex flex-column'>
                  <label htmlFor='role' className='form-label'>
                    Role
                  </label>
                  <select
                    className={`form-control ${
                      errors.role ? 'is-invalid' : ''
                    }`}
                    value={role}
                    onChange={e => {
                      setRole(e.target.value)
                      if (errors.role) {
                        setErrors(prev => {
                          const newErr = { ...prev }
                          delete newErr.role
                          return newErr
                        })
                      }
                    }}
                  >
                    <option value=''>Select Role</option>
                    {roleList.map((r: any) => (
                      <option key={r.id} value={r.id}>
                        {r.name.charAt(0).toUpperCase() + r.name.slice(1)}
                      </option>
                    ))}
                  </select>
                  {errors.role && (
                    <div className='invalid-feedback'>{errors.role}</div>
                  )}
                </div>

                {/* Submit */}
                <button type='submit' className='btn btn-primary w-100'>
                  Sign Up
                </button>
              </form>

              <p className={`${styles.loginBottomText} text-center m-0`}>
                Already have an account? <a href='/login'>Login</a> to get
                started
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
