import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AuthService } from '../../services/authApi'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import logo from '../../../../assets/images/Logo.svg'
import { Eye, EyeOff } from 'lucide-react'
import styles from '../../../../assets/styles/auth.module.scss'

export const ResetPasswordPage = () => {
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState<{
    newPassword?: string
    confirmPassword?: string
  }>({})
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  // get query params
  const uid = searchParams.get('uid')
  const token = searchParams.get('token')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' }) // clear error on typing
  }

  const validateForm = () => {
    const newErrors: typeof errors = {}

    if (!formData.newPassword) {
      newErrors.newPassword = 'New password is required'
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least of 8 characters'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    try {
      const response = await AuthService.resetPassword({
        uid: uid,
        token: token,
        new_password: formData.newPassword
      })

      if (response?.status === 200) {
        showToast('success', response?.message || 'Password reset successful!')
        navigate('/login')
      } else {
        showToast('error', response?.message || 'Password reset failed!')
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        'Reset password failed'
      showToast('error', errorMsg)
    }
  }

  return (
    <div className='container-fluid min-vh-100 p-0 d-flex align-items-center justify-content-center'>
      <div className='row w-100 min-vh-100'>
        {/* Left Image Section */}
        <div
          className={`col-12 col-md-6 align-items-center justify-content-start position-relative ${styles.loginBanner}`}
        />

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
                  <h3>Reset Password</h3>
                  <p className='mb-0'>Enter your new password below</p>
                </div>
              </div>

              <form onSubmit={handleResetPassword} className='mb-4'>
                {/* New Password */}
                <div className='mb-3 position-relative'>
                  <label className='form-label'>New Password</label>

                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    name='newPassword'
                    placeholder='New Password'
                    value={formData.newPassword}
                    onChange={handleChange}
                    className={`form-control ${
                      errors.newPassword ? 'is-invalid' : ''
                    }`}
                  />

                  <span
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className='position-absolute'
                    style={{
                      right: '16px',
                      top: '68%',
                      transform: 'translateY(-50%)',
                      cursor: 'pointer'
                    }}
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </span>

                  {errors.newPassword && (
                    <div className='invalid-feedback'>{errors.newPassword}</div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className='mb-4 position-relative'>
                  <label htmlFor='confirmPassword' className='form-label'>
                    Confirm Password
                  </label>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name='confirmPassword'
                    placeholder='Confirm Password'
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''
                    }`}
                  />
                  {/* Eye Icon Button */}
                  <span
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className='position-absolute'
                    style={{
                      right: '16px',
                      top: '68%',
                      transform: 'translateY(-50%)',
                      cursor: 'pointer'
                    }}
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </span>
                  {errors.confirmPassword && (
                    <div className='invalid-feedback'>
                      {errors.confirmPassword}
                    </div>
                  )}
                </div>

                <button type='submit' className='btn btn-primary w-100'>
                  Reset Password
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
