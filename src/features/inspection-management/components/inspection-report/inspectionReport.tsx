import { useEffect, useState, useRef } from 'react'
import { saveAs } from 'file-saver'
import { InspectionService } from '../../services/inspectionApis'
import { showToast } from '../../../../utils/toastr/ToastNotification'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLoader } from '@/utils/loader/loaderContext'

export const CreateInspectionReport = () => {
  const { showLoader, hideLoader } = useLoader()

  const navigate = useNavigate()
  const location = useLocation()
  const queryParams = new URLSearchParams(location.search)
  const inspectionId = queryParams.get('inspection_id')

  const rootStyle: React.CSSProperties = {
    fontFamily: 'Arial, Helvetica, sans-serif',
    color: '#111',
    lineHeight: 1.45,
    maxWidth: 1000,
    margin: '0 auto',
    padding: 18
  }

  const inspectionDetailLabels = {
    weather: 'Weather',
    plans_onsite: 'Plans onsite',
    building_classes: 'Building Classes & Number of stories',
    site_clean:'Site Clean?',
    // frame_type: 'Frame Type (Truss/Conventional)',
    // floor_type: 'Floor Type: Slab / Bearer Joist'
  }

  const headerStyle: React.CSSProperties = {
    textAlign: 'center',
    marginBottom: 18
  }

  const [actions, setActions] = useState<any[]>([])
  const [reportData, setReportData] = useState<any>({})
  const [inspectionTitle, setInspectionTitle] = useState<string>('')
  const [checkspecLogoBase64, setCheckspecLogoBase64] = useState<any>()
  const [checkspecReportImage, setCheckspecReportImage] = useState<any>()

  useEffect(() => {
    const loadImages = async () => {
      const logo = await toDataURL('/Checkspec_logo.jpg')
      const header = await toDataURL('/report_head_img.png')

      setCheckspecLogoBase64(logo)
      setCheckspecReportImage(header)
    }

    if (inspectionId) {
      getInspectionReportData(inspectionId)
      getInspectionTitle(inspectionId)
    }
    loadImages()
  }, [inspectionId])

  useEffect(() => {
    return () => {
      hideLoader() // 🧹 cleanup on navigation
    }
  }, [])
  

  const getInspectionReportData = async (inspectionId: string) => {
    try {
      showLoader({
        variant: 'progress',
        message: 'Fetching inspection report...'
      })

      const response = await InspectionService.getInspectionFormattedReportData(
        inspectionId
      )

      if (response?.status === 200) {
        setReportData(response.data)
        hideLoader()
      } else {
        hideLoader()
        showToast('error', 'Failed to fetch inspection details')
      }
    } catch (error: any) {
      hideLoader()
      showToast(
        'error',
        error?.response?.data?.message || 'Failed to fetch inspection details'
      )
    } finally {
      hideLoader()
    }
  }

  const getInspectionTitle = async (id: string) => {
    try {
      const response = await InspectionService.getInspectionDetailById(id)
      if (response?.data?.title) {
        setInspectionTitle(response.data.title)
      }
    } catch (error) {
      console.error('Failed to fetch inspection title', error)
    }
  }

  const reportRef = useRef<HTMLDivElement>(null)

  const toDataURL = (url: string): Promise<string> =>
    fetch(url)
      .then(response => response.blob())
      .then(
        blob =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader()
            reader.onloadend = () => resolve(reader.result as string)
            reader.onerror = reject
            reader.readAsDataURL(blob)
          })
      )

  const formatInspectionTextForDoc = (text: any) => {
    if (!text) return ''

    let formatted = text

      // Bold the heading "Limitations of this Report"
      .replace(
        /Limitations of this Report/gi,
        '<br/><strong>Limitations of this Report</strong>'
      )

      // Convert dot bullets into bullet lines
      .replace(/·\s*/g, '<br/>• ')

      // Make sure each bullet begins on a new line
      .replace(/\.\s+(?=•)/g, '.<br/>')

      // Convert any leftover newlines into <br/>
      .replace(/\n+/g, '<br/>')

    // Wrap everything inside a paragraph (Word-friendly)
    return `<p style="line-height:1.6;">${formatted}</p>`
  }

  const formatStatus = (value: any) => {
    if (value === true || value === 'true') return 'Yes'
    if (value === false || value === 'false') return 'No'
    return String(value ?? '').trim()
  }

  const downloadReportAsPDF = async () => {
    try {
      showLoader({
        variant: 'progress',
        message: 'Generating inspection report...'
      })

      const html = reportRef.current?.innerHTML
      if (!html) {
        showToast('error', 'Report content is not available')
        return
      }

      // 🔁 Convert base64 → Blob
      const base64ToBlob = (base64: string) => {
        const arr = base64.split(',')
        const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/jpeg'
        const bstr = atob(arr[1])
        let n = bstr.length
        const u8arr = new Uint8Array(n)

        while (n--) {
          u8arr[n] = bstr.charCodeAt(n)
        }

        return new Blob([u8arr], { type: mime })
      }

      const formData = new FormData()
      formData.append('html', html)
      formData.append('inspectionId', inspectionId)

      // convert site_photo (base64) → binary
      if (reportData?.site_photo) {
        const blob = base64ToBlob(reportData.site_photo)
        const file = new File([blob], 'site_photo.jpg', {
          type: blob.type
        })

        formData.append('image', file)
      }

      const response = await InspectionService.generatePDF(formData)

      const pdfUrl = response?.data?.report?.report_doc
      if (!pdfUrl) {
        showToast('error', 'PDF URL not returned from server')
        return
      }
      hideLoader()

      window.open(pdfUrl, '_blank')
    } catch (error: any) {
      console.error('❌ PDF generation failed:', error)

      showToast(
        'error',
        error?.response?.data?.message ||
          error?.message ||
          'Failed to generate inspection report'
      )
    } finally {
      hideLoader() // ✅ ALWAYS executed
    }
  }

  // Using Backend API
  const downloadReportAsDocx = async () => {
    const html = reportRef.current?.innerHTML
    if (!html) return

    const response = await InspectionService.generateDOCX({ html })

    const blob = new Blob([response.data], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    })

    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Final_Inspection_Report.docx'
    a.click()
  }

  // Using Full Html
  // const downloadReportAsDocx = async () => {
  //   if (!reportRef.current) return

  //   let htmlContent = reportRef.current.innerHTML?.trim()
  //   if (!htmlContent) return

  //   // Convert images to base64
  //   const checkspecLogo = await toDataURL('/Checkspec_logo.jpg')
  //   const reportHeaderImg = await toDataURL('/report_head_img.png')

  //   // Word-compatible HTML
  //   const fullHtml = `
  //     <html xmlns:o='urn:schemas-microsoft-com:office:office'
  //           xmlns:w='urn:schemas-microsoft-com:office:word'
  //           xmlns='http://www.w3.org/TR/REC-html40'>
  //     <head>
  //       <meta charset='utf-8'>
  //       <title>Final Inspection Report</title>
  //       <!--[if gte mso 9]>
  //       <xml>
  //         <w:WordDocument>
  //           <w:View>Print</w:View>
  //           <w:Zoom>100</w:Zoom>
  //           <w:DoNotOptimizeForBrowser/>
  //         </w:WordDocument>
  //       </xml>
  //       <![endif]-->
  //       <style>
  //         @page {
  //           size: A4;
  //           margin: 2cm;
  //           mso-page-orientation: portrait;
  //         }
  //         body {
  //           font-family: 'Arial', sans-serif;
  //           font-size: 11pt;
  //           line-height: 1.5;
  //           margin: 0;
  //           padding: 0;
  //           color: #000000;
  //         }
  //         table {
  //           border-collapse: collapse;
  //           width: 100%;
  //           mso-table-lspace: 0pt;
  //           mso-table-rspace: 0pt;
  //           mso-border-alt: solid windowtext .5pt;
  //         }
  //         td, th {
  //           border: 1pt solid windowtext;
  //           padding: 8pt;
  //           mso-border-alt: solid windowtext .5pt;
  //         }
  //         h1 {
  //           mso-style-link: "Heading 1 Char";
  //           font-size: 24pt;
  //           color: #000000;
  //         }
  //         h2 {
  //           mso-style-link: "Heading 2 Char";
  //           font-size: 18pt;
  //           color: #000000;
  //         }
  //         img {
  //           max-width: 100%;
  //           height: auto;
  //         }
  //         .page-break {
  //           page-break-before: always;
  //           mso-page-break-before: always;
  //         }
  //       </style>
  //     </head>
  //     <body>
  //       ${htmlContent
  //         .replace(/className=/g, 'class=')
  //         .replace(/&nbsp;/g, ' ')
  //         .replace(/<br>/g, '<br/>')
  //         .replace(
  //           /src=['"]\/Checkspec_logo\.jpg['"]/gi,
  //           `src="${checkspecLogo}" style="max-width:180px;height:auto;display:block;margin:0 auto 10px auto;"`
  //         )
  //         .replace(
  //           /src=['"]\/report_head_img\.png['"]/gi,
  //           `src="${reportHeaderImg}" style="max-width:220px;height:auto;display:block;margin:0 auto;"`
  //         )}
  //     </body>
  //     </html>`

  //   // Use proper MIME type for Word HTML
  //   const blob = new Blob(['\ufeff', fullHtml], {
  //     type: 'application/msword'
  //   })

  //   saveAs(blob, 'Final_Inspection_Report.doc') // Use .doc extension for Word HTML
  // }

  return (
    <div style={{ padding: 20 }}>
      <div className='page-head border-bottom pb-3 d-flex align-items-center gap-3 flex-wrap'>
        <button
          className='btn btn-secondary back-btn d-flex align-items-center justify-content-center'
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
        <p className='page-title mb-0'>Inspection Report</p>
      </div>

      <div style={{ textAlign: 'right', marginBottom: 16 }}>
        <button
          className='btn btn-primary gap-2 d-flex align-items-center text-nowrap'
          onClick={downloadReportAsPDF}
          style={{
            padding: '8px 16px',
            fontSize: 14,
            borderRadius: 6,
            border: '1px solid #007bff',
            cursor: 'pointer',
            float: 'right'
          }}
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='22'
            height='22'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            stroke-width='1.8'
            stroke-linecap='round'
            stroke-linejoin='round'
          >
            <path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' />
            <polyline points='7 10 12 15 17 10' />
            <line x1='12' y1='15' x2='12' y2='3' />
          </svg>
          <span className='btn-text'>Download As PDF</span>
        </button>
      </div>

      <div ref={reportRef}>
        <div
          className='doc-root'
          data-doc-title='Final Inspection Report'
          style={rootStyle}
        >
          {/* PAGE 1 - EXACT A4 SIZE */}
          <div className='page1-container'>
            <div
              style={{
                height: '100%',
                width: '100%',
                position: 'relative',
                padding: '20px 0'
              }}
            >
              <header
                style={{
                  ...headerStyle,
                  marginTop: '1cm'
                }}
              >
                <h1
                  style={{
                    fontSize: '34px',
                    fontWeight: '200',
                    textAlign: 'center',
                    margin: '0',
                    padding: '0',
                    color: '#3b82f6',
                    textDecoration: 'underline'
                  }}
                >
                  Inspection &amp; Defect Report
                </h1>

                <div style={{ textAlign: 'center', marginTop: '2cm' }}>
                  <div style={{ marginBottom: '1cm' }}>
                    <img
                      src={checkspecLogoBase64}
                      alt='CheckSpec Logo'
                      width='300'
                      height='auto'
                      style={{
                        display: 'block',
                        margin: '0 auto',
                        maxWidth: '300px',
                        minWidth: '180px',
                        width: '100%'
                      }}
                    />
                  </div>

                  <div style={{ marginTop: '1.5cm', textAlign: 'center' }}>
                    <img
                      src={reportData?.site_photo || checkspecReportImage}
                      alt='Report Header'
                      style={{
                        maxWidth: '220px',
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        margin: '0 auto'
                      }}
                    />
                  </div>
                </div>
              </header>

              <section
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  marginTop: '1cm',
                  width: '100%',
                  textAlign: 'center'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    width: '100%',
                    textAlign: 'center'
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      textAlign: 'center',
                      width: '80%',
                      fontSize: 18
                    }}
                  >
                    <p style={{ marginTop: '0.8cm' }}>
                      <strong>Site Address:</strong>{' '}
                      {reportData?.Inspection_Info?.site_address}
                    </p>
                    <p style={{ marginTop: '0.8cm' }}>
                    <strong>Client:</strong> {reportData?.Inspection_Info?.clientName || 'Construction Client'}
                    </p>
                    <p style={{ marginTop: '0.8cm' }}>
                      <strong>Inspector:</strong>{' '}
                      {reportData?.Inspection_Info?.inspector_name}
                    </p>
                    <p style={{ marginTop: '0.8cm' }}>
                      <strong>Date:</strong>{' '}
                      {reportData?.Inspection_Info?.inspection_date}
                    </p>
                    <p style={{ marginTop: '0.8cm' }}>
                      <strong>Prepared for:</strong> Builder / Developer /
                      Strata / Purchaser
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* PAGE 2 - EXECUTIVE SUMMARY STARTS ON NEW PAGE */}
          <div style={{ pageBreakBefore: 'always', marginTop: '20px' }}>
            <section aria-labelledby='exec-summary'>
              <h2 id='exec-summary' style={{ fontSize: 18, margin: '8px 0' }}>
                Executive Summary – {inspectionTitle || 'Inspection'}
              </h2>
              <p style={{ margin: '6px 0', color: 'inherit' }}>
                <strong style={{ color: '#111111' }}>Property:</strong>{' '}
                {reportData?.Inspection_Info?.site_address}
                <br />
                <strong>Inspector:</strong>{' '}
                {reportData?.Inspection_Info?.inspector_name}
              </p>
              <div
                dangerouslySetInnerHTML={{
                  __html: formatInspectionTextForDoc(
                    reportData?.executive_summary?.summary_text
                  )
                }}
                style={{ lineHeight: '1.6' }}
              />
            </section>
          </div>

          <div style={{ marginTop: '30px' }}>
            <section
              aria-labelledby='inspection-details'
              style={{
                width: '100%',
                marginTop: 50,
                marginBottom: 30,
                textAlign: 'center' // ensures center alignment for text
              }}
            >
              <table
                style={{
                  borderCollapse: 'collapse',
                  width: '100%',
                  backgroundColor: '#fff',
                  color: '#000',
                  fontSize: '13px',
                  margin: '10px 0'
                }}
              >
                <tbody>
                  <tr>
                    <th
                      style={{
                        backgroundColor: '#F79646',
                        color: '#000',
                        padding: '8px',
                        border: '1px solid #ddd',
                        textAlign: 'left'
                      }}
                    >
                      Inspection Type
                    </th>
                    <th
                      style={{
                        backgroundColor: '#F79646',
                        color: '#000',
                        padding: '8px',
                        border: '1px solid #ddd',
                        textAlign: 'left'
                      }}
                    >
                      {inspectionTitle || 'Inspection'}
                    </th>
                  </tr>
                </tbody>
                {/* 🔥 Dynamically generated rows */}
                {reportData?.inspection_details &&
                  Object.entries(inspectionDetailLabels).map(([key, label]) => (
                    <tr >
                      <td
                        style={{
                          border: '1px solid #ddd',
                          padding: '6px',
                          verticalAlign: 'top'
                        }}
                      >
                        {label}
                      </td>
                      <td
                        style={{
                          border: '1px solid #ddd',
                          padding: '6px',
                          verticalAlign: 'top'
                        }}
                      >
                        {reportData.inspection_details[key] || ''}
                      </td>
                    </tr>
                  ))}
              </table>
            </section>
          </div>

          {/* DEFECTS IDENTIFIED  */}
          <div style={{ pageBreakBefore: 'always', marginTop: '30px' }}>
            <section aria-labelledby='defects' style={{ marginBottom: 30 }}>
              <h2
                id='defects'
                style={{
                  fontSize: 22,
                  margin: '8px 0',
                  fontWeight: 700,
                  textDecoration: 'underline'
                }}
              >
                Defects Identified
              </h2>

              {reportData?.defects_identified?.length > 0 ? (
                reportData.defects_identified.map((defect, index) => (
                  <article
                    key={index}
                    style={{
                      border: '1px solid #ddd',
                      padding: 10,
                      marginBottom: 10
                    }}
                  >
                    {/* Defect ID */}
                    <h3
                      style={{
                        fontSize: 16,
                        margin: '4px 0',
                        color: '#365F91'
                      }}
                    >
                      {defect.defect_id ||
                        `Defect D-${String(index + 1).padStart(3, '0')}`}
                    </h3>

                    {/* Location */}
                    <p style={{ margin: '4px 0' }}>
                      <strong>Location:</strong> {defect.location || ''}
                    </p>

                    {/* Observations */}
                    <p style={{ margin: '4px 0' }}>
                      <strong>Observations:</strong> {defect.observations || ''}
                    </p>

                    {/* Findings */}
                    <p style={{ margin: '4px 0' }}>
                      <strong>Findings:</strong> {defect.findings || ''}
                    </p>

                    {/* Action Required */}
                    <p style={{ margin: '4px 0' }}>
                      <strong>Action Required:</strong>{' '}
                      {defect.action_required || ''}
                    </p>

                    {/* Risk Rating */}
                    <p
                      style={{
                        margin: '0',
                        borderTop: '1px solid #dddddd',
                        padding: 7,
                        paddingBottom: 0
                      }}
                    >
                      <strong>Risk Rating:</strong> {defect.risk_rating || ''}
                    </p>
                  </article>
                ))
              ) : (
                <p style={{ color: '#777', fontStyle: 'italic' }}>
                  No defects identified.
                </p>
              )}
            </section>
          </div>

          {/* REPORT BODY */}
          <div style={{ marginTop: '30px' }}>
            <section aria-labelledby='report-body' style={{ marginBottom: 40 }}>
              <h2
                id='report-body'
                style={{
                  fontSize: 22,
                  margin: '8px 0',
                  fontWeight: 700,
                  textDecoration: 'underline'
                }}
              >
                Report Body
              </h2>
              <p style={{ margin: '6px 0' }}>
                <strong>Inspector:</strong>{' '}
                {reportData?.Inspection_Info?.inspector_name} | License No.
                123456
              </p>
              <p style={{ margin: '6px 0' }}>
                <strong>Disclaimer:</strong> This report is based on a visual
                inspection only. No liability is accepted for latent conditions
                not visible at the time of inspection.
              </p>

              <h2
                style={{
                  fontSize: 18,
                  margin: '10px 0 6px',
                  color: '#365F91',
                  fontWeight: 'medium',
                  marginTop: '20px'
                }}
              >
                Inspection Checklist
              </h2>
              <table
                style={{
                  borderCollapse: 'collapse',
                  width: '100%',
                  backgroundColor: '#fff',
                  color: 'black',
                  fontSize: '14px'
                }}
              >
                {reportData?.inspection_checklist?.length > 0 ? (
                  reportData.inspection_checklist.map((row, index) => (
                    <tr key={index}>
                      {/* ITEM COLUMN */}
                      <td
                        style={{
                          border: '1px solid #ddd',
                          padding: '6px',
                          verticalAlign: 'top'
                        }}
                      >
                        {row.item || ''}
                      </td>

                      {/* STATUS COLUMN */}
                      <td
                        style={{
                          border: '1px solid #ddd',
                          padding: '6px',
                          verticalAlign: 'top'
                        }}
                      >
                        {formatStatus(row.status)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={2}
                      style={{
                        border: '1px solid #ddd',
                        padding: '6px',
                        textAlign: 'center',
                        color: '#777',
                        fontStyle: 'italic'
                      }}
                    >
                      No checklist items available.
                    </td>
                  </tr>
                )}
              </table>

              <h2
                style={{
                  fontSize: 18,
                  margin: '12px 0 6px',
                  color: '#365F91',
                  fontWeight: 'medium',
                  marginTop: '20px'
                }}
              >
                Inspector Notes
              </h2>
              <div>
              {reportData?.inspector_notes || 
              reportData?.report_body?.inspector_notes || 
              'No inspector notes available.'}
            </div>         
            <h2
                style={{
                  fontSize: 18,
                  margin: '12px 0 6px',
                  color: '#365F91',
                  fontWeight: 'medium',
                  marginTop: '20px'
                }}
              >
                General Notes/Site Diary
              </h2>
              <div>
              {reportData?.generalNotesSiteDiary || 
              reportData?.report_body?.generalNotesSiteDiary || 
              'No  General notes/Site Diary available.'}
            </div>
            </section>
          </div>

          {/* PHOTO EVIDENCE - Add forced page break and fix table */}
          <div style={{ pageBreakBefore: 'always', marginTop: '30px' }}>
            <section
              aria-labelledby='photo-evidence'
              style={{ marginBottom: 12 }}
            >
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  border: '1px solid #ddd',
                  backgroundColor: '#fff',
                  color: 'black',
                  fontSize: '12px',
                  tableLayout: 'fixed'
                }}
              >
                <thead>
                  <tr
                    style={{
                      backgroundColor: '#F79646',
                      color: 'black',
                      fontWeight: 'bold'
                    }}
                  >
                    <td
                      colSpan={3}
                      style={{ padding: '8px', textAlign: 'center' }}
                    >
                      Photo Evidence
                    </td>
                  </tr>
                  <tr
                    style={{
                      backgroundColor: '#fff',
                      fontWeight: 'bold',
                      fontSize: '13px'
                    }}
                  >
                    <td style={{ border: '1px solid #ddd', padding: '6px' }}>
                      Item
                    </td>
                    <td style={{ border: '1px solid #ddd', padding: '6px' }}>
                      Image
                    </td>
                    <td style={{ border: '1px solid #ddd', padding: '6px' }}>
                      Notes
                    </td>
                  </tr>
                </thead>

                <tbody>
                  {reportData?.photo_evidence?.length > 0 ? (
                    reportData.photo_evidence.map((row, index) => (
                      <tr
                        key={index}
                        style={{ backgroundColor: '#fff', fontSize: '13px' }}
                      >
                        {/* ITEM */}
                        <td
                          style={{
                            border: '1px solid #ddd',
                            verticalAlign: 'top',
                            padding: '10px',
                            width: '25%'
                          }}
                        >
                          {index + 1}. {row.item || ''}
                        </td>

                        {/* IMAGE */}
                        <td
                          style={{
                            border: '1px solid #ddd',
                            textAlign: 'center',
                            padding: '10px',
                            width: '35%'
                          }}
                        >
                          {row.image ? (
                            <img
                              src={row.image}
                              alt={row.item}
                              style={{
                                maxWidth: '100%',
                                height: 'auto',
                                maxHeight: '150px',
                                objectFit: 'contain'
                              }}
                            />
                          ) : (
                            <span
                              style={{ color: '#777', fontStyle: 'italic' }}
                            >
                              No image
                            </span>
                          )}
                        </td>

                        {/* NOTES */}
                        <td
                          style={{
                            border: '1px solid #ddd',
                            padding: '10px',
                            textAlign: 'justify',
                            width: '40%'
                          }}
                        >
                          {row.notes || ''}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={3}
                        style={{
                          border: '1px solid #ddd',
                          padding: '10px',
                          textAlign: 'center',
                          color: '#777',
                          fontStyle: 'italic'
                        }}
                      >
                        No photo evidence available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          </div>

          {/* INSPECTION FINDINGS */}
          <div style={{ pageBreakBefore: 'always', marginTop: '30px' }}>
            <section
              aria-labelledby='inspection-findings'
              style={{ marginBottom: 12 }}
            >
              {/* <h2
              id='inspection-findings'
              style={{ fontSize: 18, margin: '8px 0' }}
            >
              Inspection Findings – Non-Compliance with NCC/AS
            </h2> */}

              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  border: '1px solid #ddd',
                  backgroundColor: '#fff',
                  color: 'black'
                }}
              >
                <thead>
                  <tr
                    style={{
                      backgroundColor: '#F79646',
                      color: 'black',
                      fontWeight: 'bold',
                      fontSize: '16px'
                    }}
                  >
                    <td colSpan={4} style={{ padding: '8px' }}>
                      Inspection Findings – Non-Compliance with NCC/AS
                    </td>
                  </tr>

                  <tr
                    style={{
                      backgroundColor: '#F79646',
                      fontWeight: 'bold',
                      fontSize: '13px'
                    }}
                  >
                    <td
                      style={{
                        border: '1px solid #ddd',
                        padding: '6px',
                        textDecoration: 'underline'
                      }}
                    >
                      Item
                    </td>
                    <td
                      style={{
                        border: '1px solid #ddd',
                        padding: '6px',
                        textDecoration: 'underline'
                      }}
                    >
                      Location
                    </td>
                    <td
                      style={{
                        border: '1px solid #ddd',
                        padding: '6px',
                        textDecoration: 'underline'
                      }}
                    >
                      Observations / Findings / Action required
                    </td>
                    <td
                      style={{
                        border: '1px solid #ddd',
                        padding: '6px',
                        textDecoration: 'underline'
                      }}
                    >
                      Photograph reference
                    </td>
                  </tr>
                </thead>

                <tbody>
                  {reportData?.inspection_findings?.length > 0 ? (
                    reportData?.inspection_findings?.map(
                      (row: any, index: any) => (
                        <tr
                          key={index}
                          style={{ backgroundColor: '#fff', fontSize: '13px' }}
                        >
                          {/* ITEM */}
                          <td
                            style={{
                              border: '1px solid #ddd',
                              verticalAlign: 'top',
                              padding: '10px',
                              textDecoration: 'underline',
                              width: '10%'
                            }}
                          >
                            {index + 1}. {row.item || ''}
                          </td>

                          {/* LOCATION */}
                          <td
                            style={{
                              border: '1px solid #ddd',
                              verticalAlign: 'top',
                              padding: '10px',
                              textDecoration: 'underline',
                              width: '20%'
                            }}
                          >
                            {row.location || ''}
                          </td>

                          {/* OBS / FINDINGS / ACTION */}
                          <td
                            style={{
                              border: '1px solid #ddd',
                              padding: '10px',
                              textAlign: 'justify',
                              width: '45%'
                            }}
                          >
                            <strong>Observations:</strong>
                            <br />
                            {row.observations_findings_action?.observations ||
                              ''}
                            <br />
                            <br />

                            <strong>Findings:</strong>
                            <br />
                            {row.observations_findings_action?.findings || ''}
                            <br />
                            <br />

                            <strong>Action Required:</strong>
                            <br />
                            {row.observations_findings_action
                              ?.action_required || ''}
                          </td>

                          {/* PHOTO */}
                          <td
                            style={{
                              border: '1px solid #ddd',
                              padding: '10px',
                              textAlign: 'center',
                              verticalAlign: 'top',
                              width: '25%'
                            }}
                          >
                            {row.photo_reference?.image ? (
                              <>
                                <img
                                  src={row.photo_reference.image}
                                  alt={row.item}
                                  style={{
                                    maxWidth: '100%',
                                    height: 'auto',
                                    borderRadius: '4px'
                                  }}
                                />
                                <br />
                                <p
                                  style={{
                                    margin: '0',
                                    textDecoration: 'underline',
                                    fontSize: '13px',
                                    marginTop: '6px'
                                  }}
                                >
                                  {row.photo_reference.caption
                                    ? `Photo: ${row.photo_reference.caption}`
                                    : 'Photo'}
                                </p>
                              </>
                            ) : (
                              <span
                                style={{ color: '#777', fontStyle: 'italic' }}
                              >
                                No image
                              </span>
                            )}
                          </td>
                        </tr>
                      )
                    )
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        style={{
                          border: '1px solid #ddd',
                          padding: '12px',
                          textAlign: 'center',
                          color: '#777',
                          fontStyle: 'italic'
                        }}
                      >
                        No findings available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          </div>

          {/* ACTION REGISTER and SIGNATURE - Add page break */}
          <div style={{ pageBreakBefore: 'always', marginTop: '30px' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                border: '1px solid #ddd',
                backgroundColor: '#fff',
                color: 'black',
                marginTop: 25
              }}
            >
              <thead>
                <tr
                  style={{
                    backgroundColor: '#F79646',
                    color: 'black',
                    fontWeight: 'bold',
                    fontSize: '16px'
                  }}
                >
                  <td colSpan={3} style={{ padding: '8px' }}>
                    Action Register
                  </td>
                </tr>
                <tr
                  style={{
                    backgroundColor: '#F79646',
                    fontWeight: 'bold',
                    fontSize: '13px'
                  }}
                >
                  <td style={{ border: '1px solid #fff', padding: '6px' }}>
                    Item
                  </td>
                  <td style={{ border: '1px solid #fff', padding: '6px' }}>
                    Task
                  </td>
                  <td style={{ border: '1px solid #fff', padding: '6px' }}>
                    Responsible Party
                  </td>
                </tr>
              </thead>

              <tbody>
                {reportData?.action_register?.length > 0 &&
                  reportData?.action_register.map((act: any, index: any) => (
                    <tr
                      key={index}
                      style={{ backgroundColor: '#fafafa', fontSize: '13px' }}
                    >
                      {/* Row Number */}
                      <td
                        style={{
                          border: '1px solid #fff',
                          verticalAlign: 'top',
                          padding: '10px'
                        }}
                      >
                        {index + 1}.
                      </td>

                      {/* Description */}
                      <td
                        style={{
                          border: '1px solid #fff',
                          textAlign: 'left',
                          padding: '10px'
                        }}
                      >
                        {act?.task || 'No description'}
                      </td>

                      {/* Assignee */}
                      <td
                        style={{
                          border: '1px solid #fff',
                          padding: '10px',
                          textAlign: 'justify'
                        }}
                      >
                        {act?.responsible_party || '—'}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>

            <section style={{ marginTop: 30 }}>
              <h2
                style={{
                  fontSize: 22,
                  margin: '8px 0',
                  fontWeight: 700,
                  textDecoration: 'underline'
                }}
              >
                Inspector Signoff
              </h2>
              <br />

              {/* SIGNATURE ROW */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  margin: '8px 0'
                }}
              >
                <strong>Signed:</strong>

                {reportData?.inspector_signoff?.signed ? (
                  <img
                    src={reportData.inspector_signoff.signed}
                    alt='Signature'
                    style={{
                      maxWidth: 190,
                      height: 'auto',
                      border: '1px solid #ddd',
                      padding: 4,
                      borderRadius: 4
                    }}
                  />
                ) : (
                  <span>___________________________</span>
                )}
              </div>

              {/* DATE ROW */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  margin: '8px 0'
                }}
              >
                <strong>Date:</strong>

                {reportData?.inspector_signoff?.date ? (
                  <span>{reportData.inspector_signoff.date}</span>
                ) : (
                  <span>___________________________</span>
                )}
              </div>
            </section>
          </div>

          <footer
            style={{
              textAlign: 'center',
              marginTop: 18,
              fontSize: 18,
              color: '#000',
              fontWeight: 'bold'
            }}
          >
            End of Report
            <br />
            {/* <span>Page 7 of 7</span> */}
          </footer>
        </div>
      </div>
    </div>
  )
}
