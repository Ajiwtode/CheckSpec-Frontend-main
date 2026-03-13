import { Navigate, Outlet, useLocation } from 'react-router-dom'

export default function AdminRoute () {
  let isSuperUser: boolean = false
  let accountType: string | null = null

  const userDetail = localStorage.getItem('userDetail')
  const userAccountType = localStorage.getItem('accountType')
  accountType = JSON.parse(userAccountType)
  if (userDetail) {
    const parsed = JSON.parse(userDetail)
    isSuperUser = parsed?.is_superuser
  }

  const location = useLocation()
  const currentPath = location.pathname

  const normalizedPath = currentPath.toLowerCase()
  
  const isOrgAllowed =
    accountType === 'ORGANIZATION' &&
    (normalizedPath.includes('/users') ||
      normalizedPath.includes('/master/roles'))

  // 🚫 If neither superuser nor orgAllowed → block
  if (!(isSuperUser || isOrgAllowed)) {
    return <Navigate to='/dashboard' replace />
  }

  // ✅ Allowed
  return <Outlet />
}
