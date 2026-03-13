import { useEffect, useState } from 'react'
import { PlanService } from '../../master/plan-management/services/planAPIs'
import { showToast } from '../../../utils/toastr/ToastNotification'
import { Modal } from 'bootstrap'
import { subscriptionService } from '../purchasePlanApi'
import { UserService } from '../../user-management/services/userApis'
import { useUser } from '../../../context/UserContext'
import { useNavigate } from 'react-router-dom'

export const Purchase = () => {
  const { setAccountType, setHasPurchasedPlan } = useUser()
  const navigate = useNavigate()

  const [purchasePlans, setPurchasePlans] = useState<any[]>([])
  const [page, setPage] = useState<number>(0)
  const [rowsPerPage, setRowsPerPage] = useState<number>(10)

  const [purchasePlanId, setPurchasePlanId] = useState<string | null>(null)
  const [loginUserId, setLoginUserId] = useState<string>('')

  const [userActivePlan, setUserActivePlan] = useState<any>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  /* ---------------------- Fetch Plans ---------------------- */
  const getAllPurchasePlans = async (pageNum = 0, pageSize = 10) => {
    try {
      const response = await PlanService.getPlans({
        page: pageNum + 1,
        page_size: pageSize,
        search: ''
      })

      if (response?.data?.results) {
        setPurchasePlans(response.data.results)
      } else {
        showToast('error', response?.message || 'Failed to fetch plans')
      }
    } catch (error: any) {
      showToast(
        'error',
        error?.response?.data?.message || 'Failed to fetch plans'
      )
    }
  }

  /* ---------------------- Fetch User & Subscription ---------------------- */
  const fetchUserAndSubscription = async (userId: string) => {
    try {
      const response = await UserService.getUserDetailById(userId)
      const user = response?.data?.user

      if (!user) throw new Error('User not found')

      setAccountType(user.account_type)
      localStorage.setItem('accountType', JSON.stringify(user.account_type))

      if (user?.active_plan?.id) {
        const subResponse =
          await subscriptionService.getPurchasedPlanById(
            user.active_plan.id
          )
        if (subResponse?.data) {
          setUserActivePlan(subResponse.data)
        }
      } else {
        setUserActivePlan(null)
      }
    } catch (error: any) {
      showToast(
        'error',
        error?.response?.data?.message || 'Failed to fetch user detail'
      )
    }
  }

  /* ---------------------- Initial Load ---------------------- */
  useEffect(() => {
    const userDetail = localStorage.getItem('userDetail')
    if (!userDetail) return

    const parsed = JSON.parse(userDetail)
    if (parsed?.id) {
      setLoginUserId(parsed.id)
      fetchUserAndSubscription(parsed.id)
    }
  }, [])

  /* ---------------------- Pagination Change ---------------------- */
  useEffect(() => {
    getAllPurchasePlans(page, rowsPerPage)
  }, [page, rowsPerPage])

  /* ---------------------- Purchase Plan ---------------------- */
  const handlePurchase = async () => {
    if (!purchasePlanId || !loginUserId) return

    try {
      const response = await subscriptionService.purchaseSubscription({
        user_id: loginUserId,
        plan_id: purchasePlanId
      })

      if (!response?.data) {
        showToast('error', response?.message || 'Purchase failed')
        return
      }

      showToast('success', response?.message || 'Plan purchased successfully')

      const modalEl = document.getElementById('purchaseConfirmationModal')
      if (modalEl) {
        Modal.getInstance(modalEl)?.hide()
      }

      setPurchasePlanId(null)
      setHasPurchasedPlan(true)

      // Refresh only user data (no duplicate calls)
      fetchUserAndSubscription(loginUserId)
    } catch (error: any) {
      showToast(
        'error',
        error?.response?.data?.message || 'Purchase plan failed'
      )
    }
  }

  /* ---------------------- Navigation ---------------------- */
  const handleSelectPlan = (plan: any) => {
    navigate('/payment', { state: plan })
  }

  /* ---------------------- UI ---------------------- */
  return (
    <div className='purchase-plan'>
      <div className='page-head d-flex justify-content-between align-items-center gap-3 flex-wrap'>
        <p className='page-title'>Choose the plan that's right for you!</p>
      </div>

      <div className='row g-4'>
        {purchasePlans.length > 0 ? (
          purchasePlans.map((plan, index) => {
            const isUserPlan = userActivePlan?.plan === plan.id
            const isExpired = userActivePlan?.is_expired === true

            let buttonText = 'Get Started Now'
            let isDisabled = false

            if (isUserPlan && !isExpired) {
              buttonText = 'Your Plan'
              isDisabled = true
            }

            if (isUserPlan && isExpired) {
              buttonText = 'Renew'
              isDisabled = false
            }

            return (
              <div className='col-md-4' key={plan.id}>
                <div
                  className={`plan-card h-100 ${hoveredIndex === index
                    ? 'border-hover'
                    : 'border-default'
                    }`}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className='card-body d-flex flex-column'>
                    <div className='card-top text-center'>
                      <p className='card-title'>{plan.name}</p>
                      <p className='card-subtitle'>
                        {plan.plan_type === 'enterprise'
                          ? 'Best For Enterprise/Organizations'
                          : 'Best For Individual Inspectors'}
                      </p>

                      <div className='d-flex gap-2 justify-content-center align-items-center'>
                        <p className='price'>${plan.price}</p>
                        <small className='price-text'>
                          $<br />
                          {plan.interval}
                        </small>
                      </div>
                    </div>

                    <div>
                      <p className='feature-title'>This Pack Includes:</p>
                      <ul>
                        <li>
                          <b>{plan.defect_limit} Defects</b>
                        </li>
                        <li>
                          <b>{plan.scan_limit} Scan</b>
                        </li>
                        {plan.plan_type === 'enterprise' && (
                          <li>
                          <b>  Licenses:</b> <b>{plan.license}</b>
                          </li>
                        )}
                        <li>
                          <b>Description</b>
                          <p>{plan.description}</p>
                        </li>
                      </ul>
                    </div>

                    <div className='mt-auto'>
                      <button
                        className={`btn w-100 ${hoveredIndex === index
                          ? 'btn-primary'
                          : 'btn-secondary'
                          }`}
                        onClick={() =>
                          !isDisabled && handleSelectPlan(plan)
                        }
                        disabled={isDisabled}
                      >
                        {buttonText}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        ) : (
          <div className='col-12 text-center'>No plans found</div>
        )}
      </div>

      {/* Purchase Confirmation Modal */}
      <div
        className='modal fade'
        id='purchaseConfirmationModal'
        tabIndex={-1}
        aria-hidden='true'
      >
        <div className='modal-dialog modal-dialog-centered'>
          <div className='modal-content'>
            <div className='modal-header'>
              <button
                type='button'
                className='btn-close'
                data-bs-dismiss='modal'
              />
            </div>

            <div className='modal-body text-center'>
              <p>Purchase Confirmation?</p>
            </div>

            <div className='modal-footer justify-content-center'>
              <button
                className='btn btn-secondary'
                data-bs-dismiss='modal'
              >
                Cancel
              </button>
              <button className='btn btn-primary' onClick={handlePurchase}>
                Purchase
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
