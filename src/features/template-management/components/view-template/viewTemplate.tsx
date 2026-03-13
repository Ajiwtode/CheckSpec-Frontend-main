// src/features/templates/components/view/ViewTemplate.tsx
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'formiojs/dist/formio.full.css'
import { TemplateService } from '../../services/templateAPIs'

import { Form as AnyForm } from '@formio/react'

const Form = AnyForm as any

export const ViewTemplate = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [templateData, setTemplateData] = useState<any>(null)

  const getTemplate = async () => {
    try {
      const response = await TemplateService.getTemplateById(id)

      if (response?.data) {
        // ✅ Ensure form_json is parsed (if stored as string in DB)
        const parsedSchema =
          typeof response?.data.form_json === 'string'
            ? JSON.parse(response?.data.form_json)
            : response?.data.form_json

        setTemplateData({
          id: response?.data.id,
          template_name: response?.data.title,
          description: response?.data.description,
          form_data: parsedSchema // ✅ must be full schema
        })
      }
    } catch (error: any) {
      console.error('Error loading template', error)
    }
  }

  useEffect(() => {
    if (id) getTemplate()
  }, [id])

  if (!templateData) {
    return <div className='text-center mt-6'>Loading template...</div>
  }

  return (
    <div className='main-inner-block'>
      {/* Page Header */}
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
        <p className='page-title'>Preview Template</p>
      </div>

      {/* Template Details */}
      <div className='row mb-4'>
        <div className='col-12 col-md-4'>
          <div className='d-flex flex-column'>
            <label htmlFor='title' className='form-label'>
              Template Name <span className='text-danger'>*</span>
            </label>
            <input
              id='title'
              name='title'
              type='text'
              value={templateData.template_name}
              placeholder='Enter template name'
              readOnly
            />
          </div>
        </div>

        <div className='col-12 col-md-8'>
          <div className='d-flex flex-column'>
            <label htmlFor='description' className='form-label'>
              Description
            </label>
            <input
              id='description'
              name='description'
              type='text'
              value={templateData.description}
              placeholder='Enter template description'
              readOnly
            />
          </div>
        </div>
      </div>

      {/* Form Preview */}
      <div className='template-form'>
        <div className='heading-content'>Form</div>
        <div className='content'>
          <div className='white-box'>
            {/* ✅ cast to any for TS */}
            <Form form={templateData.form_data as any} options={{ readOnly: true }} />
          </div>
        </div>
      </div>

      {/* Action Buttons
      <div className='d-flex justify-content-center gap-3 mt-4'>
        <button
          type='button'
          className='btn btn-secondary'
          onClick={() => navigate(-1)}
        >
          Back
        </button>
        <button
          type='button'
          className='btn btn-primary'
          onClick={() => navigate(`/templates/edit/${templateData.id}`)}
        >
          Edit Details
        </button>
      </div> */}
    </div>
  )
}
