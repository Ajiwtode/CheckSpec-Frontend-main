import { useEffect, useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import { UserService } from '../../../user-management/services/userApis'
import { SiteService } from '../../../site-management/services/siteApis'
import { InspectionTypeService } from '../../../master/inspection-type-management/services/inspectionTypeService'
import { toTitleCase } from '../../../../components/helper/titleCase'
import { TemplateService } from '../../../template-management/services/templateAPIs'
import { InspectionService } from '../../services/inspectionApis'
import AddressAutocomplete from '../../../../components/AddressAutocomplete'
import { useUser } from '../../../../context/UserContext'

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

export const CreateInspectionPage = () => {
  const { accountType } = useUser()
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

  const [inspectionTypes, setInspectionTypes] = useState<any[]>([])
  const [templates, setTemplates] = useState<any[]>([])
  const [sites, setSites] = useState<any[]>([])
  const [loginUserId, setLoginUserId] = useState('')
  const [isSuperUser, setSuperUser] = useState(false)

  const navigate = useNavigate()

  // ✅ Form State
  const [formData, setFormData] = useState({
    inspectionTitle: '',
    inspector: '',
    inspectionDate: '',
    inspectionTemplate: '',
    inspectionType: '',
    siteAddress: '',
    status: '',
    address: '',
    country: ''
  })

  // ✅ Fetch coordinators from API
  const fetchCoordinators = async () => {
    try {
      const response = await UserService.getUsers({
        page: 1,
        page_size: '',
        search: '',
        account_type: undefined,
        is_active:undefined,
        created_date_from: undefined,
        created_date_to: undefined
      },'')
      if (response?.data?.results) {
        setCoordinators(response.data.results)
      }
    } catch (err: any) {
      showToast('error', err.message || 'Failed to fetch coordinators')
    }
  }

  // ✅ Validation Function
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.inspectionTitle.trim())
      newErrors.inspectionTitle = 'Inspection title is required'

    if (!formData.inspectionDate)
      newErrors.inspectionDate = 'Inspection date is required'

    if (!formData.inspectionTemplate)
      newErrors.inspectionTemplate = 'Inspection template is required'

    if (!formData.inspectionType)
      newErrors.inspectionType = 'Inspection type is required'

    if (!formData.status) newErrors.status = 'Status is required'

    if ((accountType === 'INDIVIDUAL' || accountType === 'ORG_USER') && !isSuperUser) {
      if (!address.formattedAddress) newErrors.address = 'Site Address is required'
    } else {
      if (!formData.siteAddress)
        newErrors.siteAddress = 'Site address is required'

      if (!formData.inspector) newErrors.inspector = 'Inspector is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ✅ Generic change handler
  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' })) // Clear error when user updates value
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    try {
      let site_address: any
      let inspector: any

      if ((accountType === 'INDIVIDUAL' || accountType === 'ORG_USER') && !isSuperUser) {
        site_address = address
        inspector = loginUserId
      } else {
        site_address = formData.siteAddress
        inspector = formData.inspector
      }

      const payload = {
        title: formData.inspectionTitle,
        inspector_id: inspector,
        inspection_date: formData.inspectionDate,
        inspection_template_id: formData.inspectionTemplate,
        inspector_type_id: formData.inspectionType,
        site_id: site_address,
        status: formData.status,
        added_by_id: loginUserId
      }
      console.log(payload,"payload___");
      

      let response: any

      if ((accountType === 'INDIVIDUAL' || accountType === 'ORG_USER') && !isSuperUser)
        response = await InspectionService.createInspectionWithSite(payload)
      else response = await InspectionService.createInspection(payload)

      console.log(response, '__response____')

      if (response?.data) {
        showToast(
          'success',
          response?.message || 'Inspection created successfully'
        )
        navigate(
          `/inspections/start/${response?.data?.inspection_template?.id}?inspection_id=${response?.data?.id}`
        )
      } else {
        showToast('error', response?.message || 'Failed to create Inspection')
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        'Create Inspection failed'
      console.error('❌ Add error:', errorMsg)
      showToast('error', errorMsg)
    }
  }

  const fetchInspectionTypes = async (
    pageNum: number = 1,
    pageSize: any = '',
    searchParam: string = ''
  ) => {
    try {
      const response = await InspectionTypeService.getInspectiontypes({
        page: pageNum, // if your API is 1-based
        page_size: pageSize,
        search: searchParam
      })

      if (response?.data) {
        setInspectionTypes(response?.data?.results)
      } else {
        showToast(
          'error',
          response?.message || 'Failed to fetch Inspection Types'
        )
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch Inspection Types'
      console.error('❌ Fetch error:', errorMsg)
      showToast('error', errorMsg)
    }
  }

  const fetchTemplates = async (
    pageNum: number = 1,
    pageSize: any = '',
    searchParam: string = ''
  ) => {
    try {
      const response = await TemplateService.getTemplates({
        page: pageNum, // if API is 1-based
        page_size: pageSize,
        search: searchParam
      })
      if (response?.data) {
        setTemplates(response?.data?.results)
      } else {
        showToast('error', response?.message || 'Failed to fetch templates')
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        'Failed to fetch templates'
      console.error('❌ Fetch error:', errorMsg)
      showToast('error', errorMsg)
    }
  }

  const getAllSites = async (
    pageNum: number = 1,
    pageSize: any = '',
    searchParam: string = ''
  ) => {
    try {
      const response = await SiteService.getSites({
        page: pageNum, // if API is 1-based
        page_size: pageSize,
        search: searchParam
      })

      if (response?.data) {
        console.log(response?.data, 'data___')
        setSites(response?.data?.results)
      } else {
        showToast('error', response?.message || 'Failed to fetch sites')
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message || err.message || 'Failed to fetch sites'
      console.error('❌ Fetch error:', errorMsg)
      showToast('error', errorMsg)
    }
  }

  useEffect(() => {
    fetchCoordinators()
    fetchInspectionTypes()
    fetchTemplates()
    getAllSites()
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      const parsed = JSON.parse(userDetail)

      if (parsed?.id) {
        setLoginUserId(parsed.id)
        setSuperUser(parsed?.is_superuser)
      }
    }
  }, [])

  const handleAddressSelect = useCallback((place: any) => {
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
      street_address: [street_number, route].filter(Boolean).join(' '),
      suburb: locality,
      state: administrative_area_level_1,
      postcode: postal_code,
      country,
      latitude: location?.lat?.toString() || '',
      longitude: location?.lng?.toString() || '',
      formattedAddress: place.formattedAddress
    }
  
    setAddress(structuredAddress)
  }, [])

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
        <p className='page-title'>Choose Inspection Template</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Choose Site Address */}
        {!isSuperUser && (accountType === 'INDIVIDUAL' || accountType === 'ORG_USER') && (
          <div>
            <div className='page-head'>
              <p className='page-title'>Site Address</p>
            </div>
            <div className='row'>
              <div className='col-12'>
                <label className='form-label'>Site Address</label>
                 <div className={errors.address ? 'is-invalid' : ''}>
                  <AddressAutocomplete
                    value={address.formattedAddress}
                    onChange={val => {
                      setAddress(prev => ({ ...prev, formattedAddress: val }))
                      setErrors(prev => ({ ...prev, address: '' }))
                    }}
                    onSelect={handleAddressSelect}
                    placeholder='Enter site address'
                    country='AU'
                  />
              </div>
              {errors.address && (
                <small className='text-danger'>{errors.address}</small>
              )}
              </div>
            </div>
          </div>
        )}

        <div className='row'>
          {/* Inspection Title */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspection Title</label>
            <input
              type='text'
              className={`form-control ${
                errors.inspectionTitle ? 'is-invalid' : ''
              }`}
              placeholder='Enter inspection title'
              value={formData.inspectionTitle}
              onChange={e => handleChange('inspectionTitle', e.target.value)}
            />
            {errors.inspectionTitle && (
              <div className='invalid-feedback'>{errors.inspectionTitle}</div>
            )}
          </div>

          {/* Inspector */}
          {(isSuperUser || (accountType !== 'INDIVIDUAL' && accountType !== 'ORG_USER')) && (
            <div className='col-12 col-md-4'>
              <label className='form-label'>Inspector</label>
              <select
                className={`form-control ${
                  errors.inspector ? 'is-invalid' : ''
                }`}
                value={formData.inspector}
                onChange={e => handleChange('inspector', e.target.value)}
              >
                <option value=''>{coordinators.length > 0 ? 'Select inspector' : 'No inspector available'}</option>
                {coordinators.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.first_name} {c.last_name}
                  </option>
                ))}
              </select>
              {errors.inspector && (
                <div className='invalid-feedback'>{errors.inspector}</div>
              )}
            </div>
          )}

          {/* Inspection Date */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspection Date</label>
            <input
              type='date'
              className={`form-control ${
                errors.inspectionDate ? 'is-invalid' : ''
              }`}
              value={formData.inspectionDate}
              onChange={e => handleChange('inspectionDate', e.target.value)}
            />
            {errors.inspectionDate && (
              <div className='invalid-feedback'>{errors.inspectionDate}</div>
            )}
          </div>

          {/* Inspection Template */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspection Template</label>
            <select
              className={`form-control ${
                errors.inspectionTemplate ? 'is-invalid' : ''
              }`}
              value={formData.inspectionTemplate}
              onChange={e => handleChange('inspectionTemplate', e.target.value)}
            >
              <option value=''>Select inspection template</option>
              {templates.map(c => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
            {errors.inspectionTemplate && (
              <div className='invalid-feedback'>
                {errors.inspectionTemplate}
              </div>
            )}
          </div>

          {/* Inspection Type */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspection Type</label>
            <select
              className={`form-control ${
                errors.inspectionType ? 'is-invalid' : ''
              }`}
              value={formData.inspectionType}
              onChange={e => handleChange('inspectionType', e.target.value)}
            >
              <option value=''>Select inspection type</option>
              {inspectionTypes
                .filter(c => c.is_active === true)
                .map(c => (
                  <option key={c.id} value={c.id}>
                    {toTitleCase(c.name)}
                  </option>
               ))}
            </select>
            {errors.inspectionType && (
              <div className='invalid-feedback'>{errors.inspectionType}</div>
            )}
          </div>

          {/* Site Address */}
          {(isSuperUser || (accountType !== 'INDIVIDUAL' && accountType !== 'ORG_USER')) && (
            <div className='col-12 col-md-4'>
              <label className='form-label'>Site Address</label>
              <select
                className={`form-control ${
                  errors.siteAddress ? 'is-invalid' : ''
                }`}
                value={formData.siteAddress}
                onChange={e => handleChange('siteAddress', e.target.value)}
              >
                <option value=''>{sites.length > 0 ? 'Select site address' : 'No site address available'}</option>
                {sites.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.site_address?.street_address}, {c.site_address?.suburb},{' '}
                    {c.site_address?.state}
                  </option>
                ))}
              </select>
              {errors.siteAddress && (
                <div className='invalid-feedback'>{errors.siteAddress}</div>
              )}
            </div>
          )}

          {/* Status */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Status</label>
            <select
              className={`form-control ${errors.status ? 'is-invalid' : ''}`}
              value={formData.status}
              onChange={e => handleChange('status', e.target.value)}
            >
              <option value=''>Select status</option>
              <option value='SCHEDULED'>Scheduled</option>
              <option value='IN-PROGRESS'>In Progress</option>
              {/* <option value='COMPLETED'>Completed</option> */}
            </select>
            {errors.status && (
              <div className='invalid-feedback'>{errors.status}</div>
            )}
          </div>
        </div>

        <div className='d-flex justify-content-end mt-3'>
          <button type='submit' className='btn btn-primary'>
            Start Inspection
          </button>
        </div>
      </form>
    </div>
  )
}
