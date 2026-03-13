import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import { UserService } from '../../../user-management/services/userApis'
import { SiteService } from '../../../site-management/services/siteApis'
import { InspectionTypeService } from '../../../master/inspection-type-management/services/inspectionTypeService'
import { toTitleCase } from '../../../../components/helper/titleCase'
import { TemplateService } from '../../../template-management/services/templateAPIs'
import { InspectionService } from '../../services/inspectionApis'
import { useUser } from '../../../../context/UserContext'

export const UpdateInspectionPage = () => {
  const { id } = useParams()
  const { accountType } = useUser()

  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [coordinators, setCoordinators] = useState<any[]>([])

  const [inspectionTypes, setInspectionTypes] = useState<any[]>([])
  const [templates, setTemplates] = useState<any[]>([])
  const [sites, setSites] = useState<any[]>([])
  const [loginUserId, setLoginUserId] = useState('')

  const navigate = useNavigate()

  // ✅ Form State
  const [formData, setFormData] = useState({
    inspectionTitle: '',
    inspector: '',
    inspectionDate: '',
    inspectionTemplate: '',
    inspectionType: '',
    siteAddress: '',
    status: ''
  })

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

  // ✅ Validation Function
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.inspectionTitle.trim())
      newErrors.inspectionTitle = 'Inspection title is required'
    if (!formData.inspector) newErrors.inspector = 'Inspector is required'
    if (!formData.inspectionDate)
      newErrors.inspectionDate = 'Inspection date is required'
    if (!formData.inspectionTemplate)
      newErrors.inspectionTemplate = 'Inspection template is required'
    if (!formData.inspectionType)
      newErrors.inspectionType = 'Inspection type is required'
    if (!formData.siteAddress)
      newErrors.siteAddress = 'Site address is required'
    if (!formData.status) newErrors.status = 'Status is required'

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
      const payload = {
        title: formData.inspectionTitle,
        inspector_id: formData.inspector,
        inspection_date: formData.inspectionDate,
        inspection_template_id: formData.inspectionTemplate,
        inspector_type_id: formData.inspectionType,
        site_id: formData.siteAddress,
        status: formData.status,
        added_by_id:loginUserId
      }

      const response = await InspectionService.updateInspection(id, payload)

      if (response?.data) {
        showToast(
          'success',
          response?.message || 'Inspection created successfully'
        )
        navigate('/inspections')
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

  //   const fetchInspectionDetails = async () => {
  //     try {
  //       const res = await InspectionService.getUserDetailByID(id)
  //       if (res?.data) {
  //         const data = res.data
  //         setFormData({
  //           inspectionTitle: data.inspectionTitle || '',
  //           inspector: data.inspector || '',
  //           inspectionDate: data.inspectionDate || '',
  //           inspectionTemplate: data.inspectionTemplate || '',
  //           inspectionType: data.inspectionType || '',
  //           siteAddress: data.siteAddress || '',
  //           status: data.status || ''
  //         })
  //       }
  //     } catch (error) {
  //       console.error('Error fetching inspection details:', error)
  //     }
  //   }

  const getUserDetailByID = async (id: string) => {
    try {
      const response = await InspectionService.getInspectionDetailById(id)

      if (response?.data) {
        const data = response.data
        console.log(data, 'data_________')

        setFormData({
          inspectionTitle: data.title || '', // corresponds to "title"
          inspector: String(data.inspector?.id || ''), // inspector object → id
          inspectionDate: data.inspection_date || '', // inspection_date
          inspectionTemplate: data.inspection_template?.id || '', // inspection_template object → id
          inspectionType: data.inspector_type?.id || '', // inspector_type object → id
          siteAddress: data.site?.id || '', // site object → id
          status: data.status || '' // IN-PROGRESS / COMPLETED / etc
        })
      } else {
        showToast('error', 'Failed to fetch inspection details')
      }
    } catch (error: any) {
      showToast(
        'error',
        error?.response?.data?.message || 'Failed to fetch inspection details'
      )
    }
  }

  useEffect(() => {
    getUserDetailByID(id)
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      const parsed = JSON.parse(userDetail)
      if (parsed?.id) {
        setLoginUserId(parsed.id)
      }
    }
  }, [id])

  useEffect(() => {
    fetchCoordinators()
    fetchInspectionTypes()
    fetchTemplates()
    getAllSites()
  }, [])

  const handleBack = () => navigate(-1)

  return (
    <div className='addsite'>
      <div className='page-head border-bottom pb-3 d-flex align-items-center gap-3 flex-wrap'>
        <button className='btn btn-secondary back-btn d-flex align-items-center justify-content-center' onClick={handleBack}>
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
        <p className='page-title mb-0'>Edit Inspection</p>
      </div>

      <form onSubmit={handleSubmit}>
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
          {(accountType !== 'INDIVIDUAL' &&  accountType !== 'ORG_USER') && (
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspector</label>
            <select
              className={`form-control ${errors.inspector ? 'is-invalid' : ''}`}
              value={formData.inspector}
              onChange={e => handleChange('inspector', e.target.value)}
            >
              <option value=''>Select inspector</option>
              {coordinators.map(c => (
                <option key={c.id} value={String(c.id)}>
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
              {inspectionTypes.map(c => (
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
          <div className='col-12 col-md-4'>
            <label className='form-label'>Site Address</label>
            <select
              className={`form-control ${
                errors.siteAddress ? 'is-invalid' : ''
              }`}
              value={formData.siteAddress}
              onChange={e => handleChange('siteAddress', e.target.value)}
            >
              <option value=''>Select site address</option>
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

          {/* Status */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Status</label>
            <select
              className={`form-control ${errors.status ? 'is-invalid' : ''}`}
              value={formData.status}
              onChange={e => handleChange('status', e.target.value)}
            >
              <option value=''>Select status</option>
              <option value='IN-PROGRESS'>In Progress</option>
              <option value='SCHEDULED'>Scheduled</option>
              <option value='COMPLETED'>Completed</option>
            </select>
            {errors.status && (
              <div className='invalid-feedback'>{errors.status}</div>
            )}
          </div>
        </div>

        <div className='d-flex justify-content-end mt-3'>
          <button type='submit' className='btn btn-primary'>
            Update Inspection
          </button>
        </div>
      </form>
    </div>
  )
}
