import { useEffect, useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import { toTitleCase } from '../../../../components/helper/titleCase'
import { InspectionService } from '../../services/inspectionApis'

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

export const ViewInspectionPage = () => {
  const { id } = useParams()

  const [inspectionData, setInspectionData] = useState<any>(null)

  const navigate = useNavigate()

  const getInspectionDetail = async (id: string) => {
    try {
      const response = await InspectionService.getInspectionDetailById(id)
      console.log(response,"response____");
      
      if (response?.data) {
        setInspectionData(response.data)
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
    getInspectionDetail(id)
  }, [id])
  
  if (!inspectionData)
    return <p className='text-center mt-5'>Loading inspection details...</p>

  const site = inspectionData.site
  const inspector = inspectionData.inspector
  const template = inspectionData.inspection_template
  const type = inspectionData.inspector_type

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
        <p className='page-title'>View Inspection</p>
      </div>

      <form>
        <div className='row'>
          {/* Inspection Title */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspection Title</label>
            <input
              type='text'
              className='form-control'
              value={inspectionData?.title || ''}
              disabled
            />
          </div>

          {/* Inspector */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspector</label>
            <input
              type='text'
              className='form-control'
              value={`${inspector?.first_name || ''} ${
                inspector?.last_name || ''
              }`}
              disabled
            />
          </div>

          {/* Inspection Date */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspection Date</label>
            <input
              type='text'
              className='form-control'
              value={inspectionData?.inspection_date || ''}
              disabled
            />
          </div>

          {/* Inspection Template */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspection Template</label>
            <input
              type='text'
              className='form-control'
              value={template?.title || ''}
              disabled
            />
          </div>

          {/* Inspection Type */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspection Type</label>
            <input
              type='text'
              className='form-control'
              value={toTitleCase(type?.name || '')}
              disabled
            />
          </div>

          {/* Site Address */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Site Address</label>
            <textarea
              className='form-control'
              rows={2}
              disabled
              value={
                site?.site_address
                  ? `${site.site_address.street_address}, ${site.site_address.suburb}, ${site.site_address.state}, ${site.site_address.postcode}`
                  : ''
              }
            />
          </div>

          {/* Status */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Status</label>
            <input
              type='text'
              className='form-control'
              value={toTitleCase(inspectionData?.status || '')}
              disabled
            />
          </div>

          {/* Inspector Email */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Inspector Email</label>
            <input
              type='text'
              className='form-control'
              value={inspector?.email || ''}
              disabled
            />
          </div>

          {/* Created At */}
          <div className='col-12 col-md-4'>
            <label className='form-label'>Created At</label>
            <input
              type='text'
              className='form-control'
              value={
                new Date(inspectionData?.created_at).toLocaleString() || ''
              }
              disabled
            />
          </div>
        </div>
      </form>
    </div>
  )
}
