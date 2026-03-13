import { useEffect, useState } from 'react'
import { AuthService } from '../../services/authApi'
import { useNavigate, Link } from 'react-router-dom'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import logo from '../../../../assets/images/Logo.svg'
import styles from '../../../../assets/styles/auth.module.scss'
import { RoleService } from '../../../master/role-management/services/roleApis'

export const SignupPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [roleList, setRoles] = useState<any[]>([])
  const [acceptTerms, setAcceptTerms] = useState(false)

  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const navigate = useNavigate()

  // Fetch Roles
  const fetchRolesAdmin = async () => {
    try {
      const response = await RoleService.getAdminRoles()
      if (response?.data) {
         setRoles(response?.data.filter((role: any) => role.is_active === true))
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

  // Form Validation
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!name.trim()) newErrors.name = 'Name is required'

    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!role) newErrors.role = 'Please select a role'

    if (!acceptTerms)
      newErrors.acceptTerms = 'You must accept the Terms & Conditions'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle Signup
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      const response = await AuthService.signUp({ name, email, role })

      if (response?.data) {
        showToast('success', response?.message || 'Signup successful')
        navigate('/setup-password-message')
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

  useEffect(() => {
    fetchRolesAdmin()
  }, [])

  return (
    <div className="container-fluid min-vh-100 p-0 d-flex align-items-center justify-content-center">
      <div className="row w-100 min-vh-100">

        {/* Left Side Banner */}
        <div
          className={`col-12 col-md-6 align-items-center justify-content-start position-relative ${styles.loginBanner}`}
        ></div>

        {/* Right Form Section */}
        <div className="col-12 col-md-6">
          <div className="row h-100 d-flex align-items-center justify-content-center">
            <div className="col-12 col-md-8 p-4">

              {/* Logo and Header */}
              <div className={`text-center ${styles.loginTop}`}>
                <img
                  src={logo}
                  alt="CheckSpec Logo"
                  style={{ maxWidth: '150px', cursor: 'pointer' }}
                  className="mb-3"
                  onClick={() => navigate('/')}
                />
                <div className="mt-3">
                  <h3>Sign Up to get started</h3>
                  <p className="mb-0">
                    Manage sites, inspections, and reports seamlessly with our CRM.
                  </p>
                </div>
              </div>

              {/* Signup Form */}
              <form onSubmit={handleSignup} className="mb-4">

                {/* Name */}
                <div className="mb-3 d-flex flex-column">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    type="text"
                    placeholder="Enter Full Name"
                    value={name}
                    onChange={(e) => {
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
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>

                {/* Email */}
                <div className="mb-3 d-flex flex-column">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    value={email}
                    placeholder="Enter Email"
                    onChange={(e) => {
                      const val = e.target.value
                      setEmail(val)

                      if (val.trim() === '') {
                        setErrors(prev => ({ ...prev, email: 'Email is required' }))
                      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                        setErrors(prev => ({ ...prev, email: 'Enter a valid email address' }))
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
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>

                {/* Role */}
                <div className="mb-3 d-flex flex-column">
                  <label htmlFor="role" className="form-label">Role</label>
                  <select
                    className={`form-control ${errors.role ? 'is-invalid' : ''}`}
                    value={role}
                    onChange={(e) => {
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
                    <option value="">Select Role</option>
                    {roleList.map((r: any) => (
                      <option key={r.id} value={r.id}>
                        {r.name.charAt(0).toUpperCase() + r.name.slice(1)}
                      </option>
                    ))}
                  </select>
                  {errors.role && (
                    <div className="invalid-feedback">{errors.role}</div>
                  )}
                </div>

                <div className="mb-3 d-flex align-items-center">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={acceptTerms}
                    onChange={(e) => {
                      setAcceptTerms(e.target.checked)
                      if (errors.acceptTerms) {
                        setErrors(prev => {
                          const updated = { ...prev }
                          delete updated.acceptTerms
                          return updated
                        })
                      }
                    }}
                    className={`form-check-input ${errors.acceptTerms ? 'is-invalid' : ''}`}
                    style={{
                      width: "16px",
                      height: "16px",
                      cursor: "pointer",
                      marginRight: "8px"
                    }}
                  />

                  <label
                    htmlFor="terms"
                    className={`${styles.loginBottomText} text-center m-0`}
                  >
                    I accept the{" "}
                    <a
                      href="/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#FB650E", textDecoration: "none" }}
                    >
                      Terms & Conditions 
                    </a>
                       {" "}and{" "}
                     <a
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#FB650E", textDecoration: "none" }}
                    >
                      Privacy Policy
                    </a>
                  </label>


                </div>
                {errors.acceptTerms && (
                  <div className="invalid-feedback d-block">
                    {errors.acceptTerms}
                  </div>
                )}

                {/* Submit */}
                <button type="submit" className=" mt-2 btn btn-primary w-100">
                  Sign Up
                </button>
              </form>

              {/* Login Link */}
              <p className={`${styles.loginBottomText} text-center m-0`}>
                Already have an account?{' '}
                <Link to="/login" style={{ color: '#FB650E', textDecoration: 'none' }}>
                  Login
                </Link>{' '}
                to get started
              </p>

            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
