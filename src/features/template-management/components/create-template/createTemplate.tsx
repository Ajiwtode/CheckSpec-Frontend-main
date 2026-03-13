import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
// import { useDispatch, useSelector } from 'react-redux'
import { FormBuilder as AnyFormBuilder } from '@formio/react'

const FormBuilder = AnyFormBuilder as any
// import * as Yup from 'yup'

// css
import './createTemplate.scss'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'formiojs/dist/formio.full.css'
import { TemplateService } from '../../services/templateAPIs'
import { showToast } from '../../../../utils/toastr/ToastNotification'

export const CreateTemplate = () => {
  const navigate = useNavigate()

  const [formSchema, setFormSchema] = useState({
    display: 'form',
    components: [] as any[]
  })

  const [templateData, setTemplateData] = useState({
    title: '',
    description: '',
    form_json: {}
  })

  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setTemplateData(prev => ({ ...prev, [name]: value }))
  }

  // const [errors, setErrors] = useState<Record<string, string>>({})

  // const handleChange = (
  //   e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  // ) => {
  //   const { name, value } = e.target

  //   if (errors[name]) {
  //     setErrors(prevErrors => ({
  //       ...prevErrors,
  //       [name]: '' // Clear error
  //     }))
  //   }

  //   if (name === 'tags') {
  //     setTemplateData({ ...templateData })
  //   } else {
  //     setTemplateData({ ...templateData, [name]: value })
  //   }
  // }

  // const templateSchema = Yup.object({
  //   title: Yup.string().required('Template title is required'),
  //   description: Yup.string().required('Description is Required')
  // })

  const forceBase64Storage = (components: any[] = []): any[] => {
    return components.map((component) => {
      // ✅ File component → force base64
      if (component?.type === "file") {
        return {
          ...component,
          storage: "base64",
          url: "",
          image: true,
          webcam: true,
        };
      }
  
      // ✅ Nested components (panel, fieldset, editgrid, etc.)
      if (Array.isArray(component.components)) {
        return {
          ...component,
          components: forceBase64Storage(component.components),
        };
      }
  
      // ✅ Columns layout
      if (Array.isArray(component.columns)) {
        return {
          ...component,
          columns: component.columns.map((col: any) => ({
            ...col,
            components: forceBase64Storage(col.components || []),
          })),
        };
      }
  
      // ✅ Rows layout (⚠️ guard required)
      if (Array.isArray(component.rows)) {
        return {
          ...component,
          rows: component.rows.map((row: any) =>
            Array.isArray(row)
              ? row.map((col: any) => ({
                  ...col,
                  components: forceBase64Storage(col.components || []),
                }))
              : row
          ),
        };
      }
  
      // ✅ Everything else (textarea, textfield, placeholder, etc.)
      return component;
    });
  };
   

  // ✅ capture form builder schema changes
  const handleFormChange = (schema: any) => {
    const updatedSchema = {
      ...schema,
      components: forceBase64Storage(schema.components || []),
    };
  
    setFormSchema(updatedSchema);
  
    setTemplateData((prev) => ({
      ...prev,
      form_json: updatedSchema,
    }));
  };

  // ✅ submit full template (meta + form schema)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // ✅ Simple validation for title
    if (!templateData.title.trim()) {
      setErrors({ title: 'Template name is required' })
      return
    }
    setErrors({})

    try {
    // ✅ APPLY base64 normalization ONLY at save time
    const normalizedSchema = {
      ...formSchema,
      components: forceBase64Storage(formSchema.components || []),
    };

    const finalTemplateData = {
      ...templateData,
      form_json: normalizedSchema,
    };

      const response = await TemplateService.createTemplate(finalTemplateData)

      if (response) {
        showToast('success', 'Template added successfully')
        navigate(-1)
      } else {
        showToast('error', 'Error occurred while adding template')
      }
    } catch (error: any) {
      console.error('API Error:', error)
      showToast('error', error?.message || 'Something went wrong')
    }
  }

  return (
    <div className='main-inner-block'>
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
        <p className='page-title'>Create Template</p>
      </div>

      <div className='row'>
        <div className='col-12 col-md-4'>
          <div className='d-flex flex-column'>
            <label htmlFor='title' className='form-label'>
              Template Name <span className='text-danger'>*</span>
            </label>
            <input
              id='title'
              name='title'
              type='text'
              value={templateData.title}
              onChange={handleInputChange}
              placeholder='Enter template name'
              className={errors.title ? 'is-invalid' : ''}
            />
            {errors.title && (
              <div className='invalid-feedback'>{errors.title}</div>
            )}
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
              onChange={handleInputChange}
              placeholder='Enter template description'
            />
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        onKeyDown={e => e.key === 'Enter' && e.preventDefault()}
        className='template-form'
      >
        <div className='heading-content'>Form Builder</div>
        <div className='content'>
          <div className='white-box'>
            <FormBuilder
              form={{ components: formSchema.components }}
              onChange={handleFormChange}
            />
          </div>

          <div className='d-flex justify-content-end mt-3'>
            <button
              type='submit'
              className='btn btn-primary gap-2 d-flex align-items-center'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='16'
                height='16'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth='2'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4'
                />
              </svg>
              Save
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
