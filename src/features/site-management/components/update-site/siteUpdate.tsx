import { useEffect, useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import { UserService } from '../../../user-management/services/userApis'
import AddressAutocomplete from '../../../../components/AddressAutocomplete'
import { SiteService } from '../../services/siteApis'

interface SiteAddress {
  street_address: string
  suburb: string
  state: string
  postcode: string
  country: string
  latitude: any
  longitude: any
  formattedAddress: string
}

export const UpdateSitePage = () => {
  const { id } = useParams()

  const [coordinator, setCoordinator] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [status, setStatus] = useState('true')
  const [address, setAddress] = useState<SiteAddress>({
    street_address: '',
    suburb: '',
    state: '',
    postcode: '',
    country: '',
    latitude: '',
    longitude: '',
    formattedAddress: ''
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [coordinators, setCoordinators] = useState<any[]>([])

  const navigate = useNavigate()

  const startDateRef = useRef<HTMLInputElement>(null)
  const endDateRef = useRef<HTMLInputElement>(null)

  // ✅ Fetch coordinators from API
  const fetchCoordinators = async () => {
    try {
      const response = await UserService.getUsers({
        page: 1,
        page_size: '',
        search: '',
        account_type: '',
        is_active: '',
        created_date_from: '',
        created_date_to: ''
      },'')
      if (response?.data?.results) {
        setCoordinators(response.data.results)
      }
    } catch (err: any) {
      showToast('error', err.message || 'Failed to fetch coordinators')
    }
  }

  // ✅ Validation
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}
    if (!coordinator) newErrors.coordinator = 'Coordinator is required'
    if (!startDate) newErrors.startDate = 'Start date is required'
    if (!endDate) newErrors.endDate = 'End date is required'
    if (!status) newErrors.status = 'Status is required'
    if (!address) newErrors.address = 'Address is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    try {
      const payload = {
        inspector: coordinator,
        start_date: startDate,
        end_date: endDate,
        status,
        title: 'Site Test',
        site_address: {
          ...address,
          latitude:
            typeof address?.latitude === 'number'
              ? Number(address.latitude.toFixed(6))
              : null,
          longitude:
            typeof address?.longitude === 'number'
              ? Number(address.longitude.toFixed(6))
              : null
        }
      }

      console.log(payload, 'payload___')

      const response = await SiteService.updatesite(id, payload)

      if (response?.data) {
        showToast('success', response?.message || 'Site created successfully')
        navigate('/sites')
      } else {
        showToast('error', response?.message || 'Failed to create site')
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message || error.message || 'Create site failed'
      console.error('❌ Add error:', errorMsg)
      showToast('error', errorMsg)
    }
  }

  // ✅ For View
  const getSiteDetailById = async (siteId: string) => {
    try {
      const response = await SiteService.getsiteById(siteId)

      if (response?.data) {
        const siteData = response.data
        const siteAddress = siteData.site_address || {}

        // setSite(siteData);
        setCoordinator(siteData.inspector || '')
        setStartDate(siteData.start_date || '')
        setEndDate(siteData.end_date || '')
        setStatus(siteData.status || '')

        setAddress({
          street_address: siteAddress.street_address || '',
          suburb: siteAddress.suburb || '',
          state: siteAddress.state || '',
          postcode: siteAddress.postcode || '',
          country: siteAddress.country || '',
          latitude: siteAddress.latitude?.toString() || '',
          longitude: siteAddress.longitude?.toString() || '',
          formattedAddress:
            siteAddress.formatted_address ||
            `${siteAddress.street_address || ''}, ${
              siteAddress.suburb || ''
            }, ${siteAddress.state || ''}, ${siteAddress.country || ''}`
        })
      } else {
        showToast('error', response?.message || 'Failed to fetch site details')
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch site details'
      showToast('error', errorMsg)
    }
  }

  useEffect(() => {
    getSiteDetailById(id)
  }, [id])

  useEffect(() => {
    fetchCoordinators()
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
        <p className='page-title'>Update Site</p>{' '}
      </div>

      <form onSubmit={handleSubmit}>
        <div className='row'>
          {/* Coordinator */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Site Coordinator</label>
            <select
              className={`form-control ${
                errors.coordinator ? 'is-invalid' : ''
              }`}
              value={coordinator}
              onChange={e => {
                setCoordinator(e.target.value)
                setErrors(prev => ({ ...prev, coordinator: '' })) // clear error
              }}
            >
              <option value=''>Select site coordinator</option>
              {coordinators.map((c: any) => (
                <option key={c.id} value={c.id}>
                  {c.first_name} {c.last_name}
                </option>
              ))}
            </select>
            {errors.coordinator && (
              <div className='invalid-feedback'>{errors.coordinator}</div>
            )}
          </div>

          {/* Start Date */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Site Start Date</label>
            <input
              type='date'
              className='form-control'
              ref={startDateRef}
              value={startDate}
              onChange={e => {
                setStartDate(e.target.value)
                setErrors(prev => ({ ...prev, startDate: '' }))
              }}
            />
            {errors.startDate && (
              <small className='text-danger'>{errors.startDate}</small>
            )}
          </div>

          {/* End Date */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Site End Date</label>
            <input
              type='date'
              className='form-control'
              ref={endDateRef}
              value={endDate}
              onChange={e => {
                setEndDate(e.target.value)
                setErrors(prev => ({ ...prev, endDate: '' }))
              }}
            />
            {errors.endDate && (
              <small className='text-danger'>{errors.endDate}</small>
            )}
          </div>

          {/* Status */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Site Status</label>
            <select
              className='form-control'
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              <option value=''>Select site status</option>
              <option value='open'>Active</option>
              <option value='closed'>Inactive</option>
            </select>
            {errors.status && (
              <small className='text-danger'>{errors.status}</small>
            )}
          </div>
        </div>

        <div className='border-bottom my-3'></div>

        {/* Address with Autocomplete */}
        <div className='page-head'>
          <p className='page-title'>Address</p>
        </div>
        <div className='row'>
          <div className='col-12'>
            <label className='form-label'>Site Address</label>

            <AddressAutocomplete
              value={address.formattedAddress}
              onChange={val => {
                setAddress(prev => ({ ...prev, formattedAddress: val }))
                setErrors(prev => ({ ...prev, address: '' }))
              }}
              onSelect={place => {
                console.log('Selected place:', place)

                const {
                  components: {
                    street_number,
                    route,
                    locality,
                    administrative_area_level_1,
                    postal_code,
                    country
                  },
                  location
                } = place

                const structuredAddress = {
                  street_address: [street_number, route]
                    .filter(Boolean)
                    .join(' '),
                  suburb: locality,
                  state: administrative_area_level_1,
                  postcode: postal_code,
                  country,
                  latitude: location?.lat?.toString() || '',
                  longitude: location?.lng?.toString() || '',
                  formattedAddress: place.formattedAddress
                }

                setAddress(structuredAddress)
              }}
              placeholder='Enter site address'
              country='AU'
            />

            {errors.address && (
              <small className='text-danger'>{errors.address}</small>
            )}
          </div>
        </div>

        <div className='d-flex justify-content-end mt-3'>
          <button
            type='submit'
            className='btn btn-primary d-flex align-items-center gap-2'
          >
            Update Site
          </button>
        </div>
      </form>
    </div>
  )
}
