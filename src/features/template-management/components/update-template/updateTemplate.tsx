import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
// css
import './updateTemplate.scss'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'formiojs/dist/formio.full.css'
// custom imports
// import { HandleApiError } from "../../../Utils/CommonErrors/HandleApiError";
import { TemplateService } from '../../services/templateAPIs'
import { showToast } from '../../../../utils/toastr/ToastNotification'

import { FormBuilder as AnyFormBuilder } from '@formio/react'

const FormBuilder = AnyFormBuilder as any

export const UpdateTemplate = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  // const userId = useSelector(
  //   (state:any) => state.auth.user.data?.body?.data?.userData?.id
  // );
  // const token = useSelector((state:any) => state.auth.user.data?.body?.data?.token);

  const [formSchema, setFormSchema] = useState({ components: [] })

  const [templateData, setTemplateData] = useState({
    title: '',
    description: ''
  })

  const getTemplate = async () => {
    try {
      const response = await TemplateService.getTemplateById(id)

      if (response?.data) {
        // ✅ Populate form + template fields
        setFormSchema({
          components: response?.data?.form_json?.components || []
        })
        setTemplateData({
          title: response?.data?.title || '',
          description: response?.data?.description || ''
        })
      } else {
        showToast('error', response?.message || 'Failed to fetch template')
      }
    } catch (error: any) {
      const errorMsg =
        error?.response?.data?.message ||
        error?.message ||
        'Failed to fetch template'
      console.error('❌ Fetch error:', errorMsg)
      showToast('error', errorMsg)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    try {
      e.preventDefault(); // ⬅️ stop full page reload
  
      // ✅ APPLY base64 normalization ONLY at save time
      const normalizedSchema = {
        ...formSchema,
        components: forceBase64Storage(formSchema.components || []),
      };
  
      const payload = {
        ...templateData,
        form_json: normalizedSchema,
      };
  
      const response = await TemplateService.updateTemplate(id, payload);
  
      if (response) {
        showToast('success', 'Template Updated Successfully');
        // navigate('/template-listing');
      } else {
        showToast('error', response.data.body.message);
      }
    } catch (error: any) {
      const errorMsg =
        error?.response?.data?.message ||
        error?.message ||
        'Failed to update template';
  
      console.error('❌ Update error:', errorMsg);
      showToast('error', errorMsg);
    }
  };
  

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

  const handleFormChange = (schema: any) => {
    // ✅ Store raw builder schema
    setFormSchema(schema);
  };
  

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setTemplateData(prev => ({ ...prev, [name]: value }))
  }

  useEffect(() => {
    if (id) getTemplate()
  }, [id])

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
        <p className='page-title'>Edit Template</p>
      </div>

      <div className='row'>
        <div className='col-12 col-md-4'>
          <div className='d-flex flex-column'>
            <label htmlFor='name' className='form-label'>
              Template Name
            </label>
            <input
              type='text'
              name='title'
              value={templateData.title}
              onChange={handleInputChange}
              placeholder='Enter template name'
            />
          </div>
        </div>

        <div className='col-12 col-md-8'>
          <div className='d-flex flex-column'>
            <label htmlFor='description' className='form-label'>
              Description
            </label>
            <input
              type='text'
              name='description'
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
              Update
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default UpdateTemplate
