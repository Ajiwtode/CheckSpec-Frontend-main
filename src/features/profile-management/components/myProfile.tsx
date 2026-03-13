import { useNavigate } from 'react-router-dom'
import { UserService } from '../../user-management/services/userApis'
import { showToast } from '../../../utils/toastr/ToastNotification'
import { useEffect, useState } from 'react'
import defaultAvatar from '../../../assets/images/profile.png' // fallback image


export const MyProfile = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState<any>(null)
  const [avatarUrl, setAvatarUrl] = useState<string>(defaultAvatar) // default fallback

  const handleEditProfile = () => {
    navigate('/edit-my-profile')
  }

  const getUserDetail = async (userId: string) => {
    try {
      const response = await UserService.getUserDetailById(userId)

      if (response?.data?.user) {
        const fetchedUser = response.data.user
        setUser(fetchedUser)

        // Determine avatar URL
        let newAvatarUrl = defaultAvatar

        // Option 1: Use full URL from response.data.profile.avatar (preferred)
        if (response.data.profile?.avatar) {
          newAvatarUrl = response.data.profile.avatar
        }
        // Option 2: Fallback to user.profile.avatar (relative path)
        else if (fetchedUser.profile?.avatar) {
          const relativePath = fetchedUser.profile.avatar
          // If it's already a full URL (starts with http), use directly
          if (relativePath.startsWith('http')) {
            newAvatarUrl = relativePath
          } 
        }

        setAvatarUrl(newAvatarUrl)
      } else {
        showToast('error', response?.message || 'Failed to fetch user details')
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch user detail'
      showToast('error', errorMsg)
    }
  }

  useEffect(() => {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      const parsed = JSON.parse(userDetail)
      const userId = parsed?.id
      if (userId) getUserDetail(userId)
    }
  }, [])

  return (
    <div className='my-profile'>
      <div className='page-head d-flex justify-content-between align-items-center gap-3 flex-wrap'>
        <p className='page-title'>Profile Details</p>
        <button
          className='btn btn-primary gap-2 d-flex align-items-center'
          onClick={handleEditProfile}
        >
          <svg
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
            />
          </svg>
          <span className='btn-text'>Edit Profile</span>
        </button>
      </div>

      <div className='border-blk profile-img-block flex-wrap align-items-center d-flex p-4'>
        <img
          src={avatarUrl}
          alt='profile photo'
          className='profile-avatar'
          onError={() => setAvatarUrl(defaultAvatar)} // fallback if image fails to load
        />
        <div className='d-flex flex-column'>
          <p className='mb-3 name'>
            {user?.first_name} {user?.last_name} <span>(Inspector)</span>
          </p>
        </div>
      </div>

      <div className='border-blk profile-detail-block p-4'>
        <div className='row'>
          <div className='col-12 col-md-4'>
            <div>
              <label>Full Name</label>
              <p className='show-details'>
                {user?.first_name} {user?.last_name}
              </p>
            </div>
          </div>
          <div className='col-12 col-md-4'>
            <div>
              <label>Work Email</label>
              <p className='show-details text-truncate'>{user?.email}</p>
            </div>
          </div>
        </div>
        <div className='row'>
          <div className='col-12 col-md-4'>
            <div>
              <label>Contact no.</label>
              <p className='show-details'>{user?.profile?.phone}</p>
            </div>
          </div>
          <div className='col-12 col-md-4 mb-0'>
            <div>
              <label>Role</label>
              <p className='show-details'>{user?.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}