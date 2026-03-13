// src/features/auth/components/login/login.tsx
import { useState } from 'react'
import { AuthService } from '../../services/authApi'
import { useNavigate, Link } from 'react-router-dom' // <-- import Link
import { showToast } from '../../../../utils/toastr/ToastNotification'
import logo from '../../../../assets/images/Logo.svg'
import styles from '../../../../assets/styles/auth.module.scss'
import { Eye, EyeOff } from 'lucide-react'

export const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  )
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Live validation just for email
    if (name === 'email') {
      if (!value.trim()) {
        setErrors(prev => ({ ...prev, email: 'Email is required' }))
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setErrors(prev => ({ ...prev, email: 'Invalid email format' }))
      } else {
        setErrors(prev => {
          const newErr = { ...prev }
          delete newErr.email
          return newErr
        })
      }
    }

    // Live validation just for password length (optional)
    if (name === 'password') {
      if (!value.trim()) {
        setErrors(prev => ({ ...prev, password: 'Password is required' }))
      } else if (value.length < 6) {
        setErrors(prev => ({
          ...prev,
          password: 'Password must be at least 6 characters'
        }))
      } else {
        setErrors(prev => {
          const newErr = { ...prev }
          delete newErr.password
          return newErr
        })
      }
    }
  }

  const validateForm = () => {
    const newErrors: typeof errors = {}
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    const deviceInfo = getDeviceInfo()

    try {
      const response = await AuthService.login({
        ...formData,
        device: deviceInfo.device,
        os: deviceInfo.os,
        browser: deviceInfo.browser
      })

      if (response?.status === 200) {

        if (response?.data?.user?.is_active === false || response?.data?.user?.is_deleted === true) {
        showToast('error', 'Your account is currently inactive. Please contact your administrator to regain access.')
        return
      }

        localStorage.setItem('token', response.data?.access)
        localStorage.setItem('refreshToken', response.data?.refresh)
        localStorage.setItem('userDetail', JSON.stringify(response.data?.user))

        showToast('success', response?.message || 'Login successful!')
        navigate('/dashboard')
      } else {
        showToast('error', response?.message || 'Something went wrong!')
      }
    } catch (error: any) {
      let errorMsg = 'Login failed'
      if (error?.email?.length) errorMsg = error.email[0]
      showToast('error', errorMsg)
    }
  }

  const getDeviceInfo = () => {
    const ua = navigator.userAgent

    // Device Type
    let device = 'Desktop'
    if (/mobile/i.test(ua)) device = 'Mobile'
    if (/tablet/i.test(ua)) device = 'Tablet'

    // OS
    let os = 'Unknown'
    if (/windows/i.test(ua)) os = 'Windows'
    else if (/mac/i.test(ua)) os = 'MacOS'
    else if (/android/i.test(ua)) os = 'Android'
    else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS'
    else if (/linux/i.test(ua)) os = 'Linux'

    // Browser
    let browser = 'Unknown'
    if (/chrome|crios/i.test(ua) && !/edge/i.test(ua)) browser = 'Chrome'
    else if (/firefox/i.test(ua)) browser = 'Firefox'
    else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browser = 'Safari'
    else if (/edge/i.test(ua)) browser = 'Edge'

    return { device, os, browser }
  }

  return (
    <div className='container-fluid min-vh-100 p-0 d-flex align-items-center justify-content-center'>
      <div className='row w-100 min-vh-100'>
        {/* Left Image Section */}
        <div
          className={`col-12 col-md-6 align-items-center justify-content-start position-relative ${styles.loginBanner}`}
        >
          {/* You can put banner text here */}
        </div>

        {/* Right Form Section */}
        <div className='col-12 col-md-6'>
          <div className='row h-100 d-flex align-items-center justify-content-center'>
            <div className='col-12 col-md-8 p-4'>
              <div className={`text-center ${styles.loginTop}`}>
                <img
                  src={logo}
                  alt='CheckSpec Logo'
                  style={{ maxWidth: '150px', cursor: 'pointer' }}
                  className='mb-3'
                  onClick={() => navigate('/')}
                />
                <div className='mt-3'>
                  <h3>Welcome back</h3>
                  <p className='mb-0'>
                    Fill the fields below to login to your account
                  </p>
                </div>
              </div>

              <form onSubmit={handleLogin} className='mb-4'>
                {/* Email */}
                <div className='mb-3'>
                  <label htmlFor='email' className='form-label'>
                    Email
                  </label>
                  <input
                    type='email'
                    name='email'
                    placeholder='Enter your email'
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-control ${
                      errors.email ? 'is-invalid' : ''
                    }`}
                  />
                  {errors.email && (
                    <div className='invalid-feedback'>{errors.email}</div>
                  )}
                </div>

                {/* Password */}
                <div className='mb-4 position-relative'>
                  {/* Forgot password link */}
                  <div className='d-flex justify-content-between mb-0 '>
                    <label htmlFor='password' className='form-label'>
                      Password
                    </label>
                    <Link
                      to='/forgot-password'
                      style={{ color: '#FB650E', textDecoration: 'none' }} // orange color
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name='password'
                    placeholder='Enter your password'
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-control ${
                      errors.password ? 'is-invalid' : ''
                    }`}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className='position-absolute pass-eye'
                    style={{
                      right: '16px',
                      top: '52px',
                      transform: 'translateY(-50%)',
                      cursor: 'pointer'
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </span>
                  {errors.password && (
                    <div className='invalid-feedback'>{errors.password}</div>
                  )}
                </div>

                <button type='submit' className='btn btn-primary w-100'>
                  Sign In
                </button>
              </form>

              {/* Sign up link */}
              <p className={`${styles.loginBottomText} text-center m-0 mt-3`}>
                Don’t have an account?{' '}
                <Link
                  to='/signup'
                  style={{ color: '#FB650E', textDecoration: 'none' }} // orange color
                >
                  Sign up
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
