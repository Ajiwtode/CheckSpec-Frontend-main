import { Link } from 'react-router-dom'
import styles from '../../../../assets/styles/auth.module.scss'

export const SetupPasswordMessage = () => {
  return (
    <div
      className='container-fluid min-vh-100 p-0'
      style={{ backgroundColor: '#f5f7fb' }}
    >
      <div className='row w-100 min-vh-100 m-0'>
        {/* Left Banner Section */}
        <div
          className={`col-12 col-md-6 d-none d-md-block ${styles.loginBanner}`}
        />

        {/* Right Full Section */}
        <div
          className='col-12 col-md-6 d-flex align-items-center justify-content-center'
          style={{ backgroundColor: '#ffffff' }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              padding: '60px 80px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              textAlign: 'center'
            }}
          >
            {/* Success Icon */}
            <div style={{ marginBottom: '24px' }}>
              <svg width='80' height='80' viewBox='0 0 24 24' fill='none'>
                <circle cx='12' cy='12' r='12' fill='#FFF4E5' />
                <path
                  d='M9.5 12.5L11 14L14.5 10.5'
                  stroke='#F97316'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </div>
            {/* Heading */}
            <h1
              style={{
                fontSize: '26px',
                fontWeight: 600,
                color: '#111827',
                marginBottom: '12px'
              }}
            >
              Password Setup Email Sent
            </h1>
            {/* Message */}
            <p
              style={{
                maxWidth: '520px',
                fontSize: '15px',
                color: '#6b7280',
                lineHeight: '1.7',
                marginBottom: '28px'
              }}
            >
              We’ve sent a secure password setup link to your registered email
              address. Please check your inbox and follow the instructions to
              set your password.
            </p>
            {/* Info Box */}
            <div
              style={{
                backgroundColor: '#f9fafb',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '14px 16px',
                fontSize: '14px',
                color: '#374151',
                marginBottom: '32px'
              }}
            >
              Didn’t receive the email? Please check your spam or junk folder.
            </div>
            {/* Go to Login */}
            <Link
              to='/login'
              style={{ color: '#FB650E', textDecoration: 'none' }} // orange color
            >
              Go To Login
            </Link>{' '}
            {/* Go to Login */}
          </div>
        </div>
      </div>
    </div>
  )
}
