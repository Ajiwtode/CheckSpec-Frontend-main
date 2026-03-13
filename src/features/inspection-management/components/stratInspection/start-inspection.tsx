import { useCallback, useEffect, useRef, useState, type JSX } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "formiojs/dist/formio.full.css";
import { Form } from "@formio/react";
import "bootstrap/dist/css/bootstrap.min.css";
import { showToast } from "../../../../utils/toastr/ToastNotification";
import { TemplateService } from "../../../template-management/services/templateAPIs";
import { Modal } from "bootstrap";
import { SiteService } from "../../../site-management/services/siteApis";
import { UserService } from "../../../user-management/services/userApis";
import { ActionService } from "../../../actions/services/actionsAPIs";
import { InspectionService } from "../../services/inspectionApis";
import {
  analyzeDefectWizards,
  getDefectWizardById,
} from "../../../defect-wizards/services";

import PizZip from "pizzip";
import PizZipUtils from "pizzip/utils/index.js";
import Docxtemplater from "docxtemplater";
import { saveAs } from "file-saver";
import {
  clearOfflineForm,
  loadOfflineForm,
  saveOfflineForm,
} from "../../../../utils/offlineStore";
import localforage from "localforage";
import { loginUser } from "../../../../utils/localStorage";

export const StartInspection = () => {
  // ✅ Helper to fetch and load the .docx template
  function loadFile(url: string, callback: (error: any, content: any) => void) {
    PizZipUtils.getBinaryContent(url, callback);
  }

  const { id } = useParams();
  const templateId = id;

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const inspectionId = queryParams.get("inspection_id");

  const navigate = useNavigate();

  const formRef = useRef<any>(null);
  const [userComment, setUserComment] = useState("");
  const [inspectionData, setInspectionData] = useState<any>(null);
  const [formSchema, setFormSchema] = useState({ componnents: [] });

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assignees, setAssignees] = useState<string[]>([]);
  const [siteAddress, setSiteAddress] = useState("");

  const [users, setUsers] = useState<any[]>([]);
  const [sites, setSites] = useState<any[]>([]);

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [currentFile, setCurrentFile] = useState<File | null>(null);
  const [currentFileName, setCurrentFileName] = useState<string | null>(null);
  const [resolvePromise, setResolvePromise] = useState<any>(null);

  const [analyzedText, setAnalyzedText] = useState(null);

  const [copied, setCopied] = useState(false);

  const [requirementMessage, setRequirementMessage] = useState({ title: '', message: '', items: [] });


  const [templateData, setTemplateData] = useState({
    inspection: inspectionId,
    template: templateId,
  });

  const [lastAnalysis, setLastAnalysis] = useState<{
    image: string | null;
    text: Record<string, string> | string | null;
  }>({
    image: null,
    text: null,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [formValues, setFormValues] = useState({});

  const [selectedRow, setSelectedRow] = useState<{
    gridKey?: string;
    rowId?: string;
    rowData?: any;
  }>({});

  const [selectedAction, setSelectedAction] = useState<any>(null);

  useEffect(() => {
    (window as any).openActionModal = (
      gridKey: string,
      rowId: string,
      rowData: any
    ) => {
      console.log("🟢 openActionModal called for:", {
        gridKey,
        rowId,
        rowData,
      });

      // Check if the row already has an action_id
      if (rowData?.action_id) {
        console.log(
          "🔵 Existing action found, opening view modal for:",
          rowData.action_id
        );
        if ((window as any).openViewModal) {
          (window as any).openViewModal(rowData.action_id);
        } else {
          console.error("❌ openViewModal not found on window");
        }
        return; // ✅ stop here, don’t open create modal
      }
      const requirements = checkActionRequirements(rowData);
      if (!requirements.canCreate) {
        // Set specific message and show requirements modal
        setRequirementMessage({
          title: requirements.title,
          message: requirements.message,
          items: requirements.items
        });
        
        const modalEl = document.getElementById("requirementsModal");
        if (modalEl) {
          const modal = new Modal(modalEl);
          modal.show();
        }
        return;
      }
      // Otherwise open create modal
      console.log("🟢 No existing action, opening create action modal");
      setSelectedRow({ gridKey, rowId, rowData });

      const modalEl = document.getElementById("createActionModal");
      if (modalEl) {
        const modal = new Modal(modalEl);
        modal.show();
      }

      console.log("SelectedRow when modal opened:", rowData);
    };
    (window as any).openViewModal = async (actionId: string) => {
      await openViewModal(actionId);
    };
  }, []);

  const openViewModal = async (actionId: string) => {
    try {
      const response = await ActionService.getActionDetailById(actionId);
      if (response?.status === 200) {
        setSelectedAction(response?.data);
        // open Bootstrap modal
        const modalEl = document.getElementById("viewActionModal");
        if (modalEl) {
          const modal = new Modal(modalEl);
          modal.show();
        }
      } else {
        showToast(
          "error",
          response?.message || "Failed to fetch action details"
        );
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Fetch action details failed";
      console.error("❌ Action details error:", errorMsg);
      showToast("error", errorMsg);
    }
  };

  const getTemplate = useCallback(
    async (templateId: any) => {
      try {
        const response = await TemplateService.getTemplateById(templateId);
        const template = response?.data;
        // console.log('Form_schema___', template.form_json)

        let parsedForm = template.form_json;
        if (typeof template.form_json === "string") {
          try {
            parsedForm = JSON.parse(template.form_json);
          } catch (err) {
            console.error("Invalid form_json format:", err);
            parsedForm = {}; // fallback
          }
        }

        setFormSchema(parsedForm);

        // --- Load any previous submission ---
        const result: any = null; // skip actual API for now
        const existingRes = result?.data?.body?.data;
        if (existingRes?.form_data) {
          const values: Record<string, any> = {};
          existingRes.form_data.forEach((field: any) => {
            values[field.key] = field.value;
          });
          setFormValues(values);
        } else {
          setFormValues({});
        }
      } catch (error: any) {
        showToast(
          "error",
          error?.message || "Error occured while fetching template"
        );
      }
    },
    [templateId]
  );

  const getInspectionDetail = async (inspectionId: string) => {
    try {
      const template = await InspectionService.getInspectionDetailById(
        inspectionId
      );

      if (template?.data) {
        setInspectionData(template.data);
        setSiteAddress(template.data?.site?.id)

        if (inspectionId && templateId) {
          const response = await InspectionService.getStartedInspection({
            inspectionId: inspectionId,
            templateId: templateId,
            is_latest:true
          });
          // console.log(response?.data[0]?.form_data, 'responses___', response)
          if (response?.status === 200) {
            console.log(response?.data[0]?.form_data, "formdata___");

            setFormValues(response?.data[0]?.form_data);
          }
        }
      } else {
        showToast("error", "Failed to fetch inspection details");
      }
    } catch (error: any) {
      showToast(
        "error",
        error?.response?.data?.message || "Failed to fetch inspection details"
      );
    }
  };

  useEffect(() => {
    if (templateId) {
      getTemplate(templateId);
    }
    localforage.removeItem("inspectionForm");
    console.log("data_cleared___");

    getInspectionDetail(inspectionId);
  }, [templateId, inspectionId, getTemplate]);

  // ✅ capture form builder schema changes
  // const handleFormChange = (changedData: any) => {
  //   if (changedData?.data) {
  //     const updatedData = structuredClone(changedData?.data)

  //     // Ensure all editgrid rows have unique rowIds
  //     Object.keys(updatedData).forEach(key => {
  //       if (Array.isArray(updatedData[key])) {
  //         updatedData[key] = updatedData[key].map((row: any) => ({
  //           rowId: row.rowId || crypto.randomUUID(),
  //           ...row
  //         }))
  //       }
  //     })

  //     setFormValues(prev => ({
  //       ...prev,
  //       ...updatedData
  //     }))
  //   }
  // }

  // ✅ Helper: Convert File → Base64
  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const compressImage = (
      file: File,
      options?: {
        maxWidth?: number;
        maxHeight?: number;
        quality?: number;
      }
    ): Promise<File> => {
      const { maxWidth = 1600, maxHeight = 1600, quality = 0.7 } = options || {};
    
      return new Promise((resolve, reject) => {
        const img = new Image();
        const reader = new FileReader();
    
        reader.onload = () => {
          img.src = reader.result as string;
        };
    
        img.onload = () => {
          let { width, height } = img;
    
          // Maintain aspect ratio
          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
    
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
    
          const ctx = canvas.getContext('2d');
          if (!ctx) return reject('Canvas not supported');
    
          ctx.drawImage(img, 0, 0, width, height);
    
          canvas.toBlob(
            blob => {
              if (!blob) return reject('Compression failed');
    
              const compressedFile = new File([blob], file.name, {
                type: 'image/jpeg',
                lastModified: Date.now()
              });
    
              resolve(compressedFile);
            },
            'image/jpeg',
            quality // 👈 compression level
          );
        };
    
        img.onerror = reject;
        reader.onerror = reject;
    
        reader.readAsDataURL(file);
      });
    };  

    const blobToFile = (blob: Blob, fileName = 'photo.jpg'): File => {
      return new File([blob], fileName, {
        type: blob.type || 'image/jpeg',
        lastModified: Date.now()
      });
    };

    const getCompressionOptionsBySize = (file: File) => {
      const sizeMB = file.size / (1024 * 1024);
    
      // VERY LARGE (camera originals)
      if (sizeMB > 6) {
        return {
          maxWidth: 2000,
          maxHeight: 2000,
          quality: 0.75
        };
      }
    
      // LARGE
      if (sizeMB > 3) {
        return {
          maxWidth: 1800,
          maxHeight: 1800,
          quality: 0.8
        };
      }
    
      // MEDIUM
      if (sizeMB > 1.5) {
        return {
          maxWidth: 1600,
          maxHeight: 1600,
          quality: 0.85
        };
      }
    
      // SMALL (don’t destroy quality)
      return {
        maxWidth: 1400,
        maxHeight: 1400,
        quality: 0.9
      };
    };    

    const fileService = useRef({
      uploadFile: async (fileName: any, file: any) => {
        console.log('✅ fileService triggered for:', file);
    
        // ✅ Normalize Blob → File
        let normalizedFile =
          file instanceof File
            ? file
            : blobToFile(file, file.name || fileName || 'camera-photo.jpg');
    
        let finalFile = normalizedFile;
    
        // ✅ Compress images dynamically based on size
        if (normalizedFile.type.startsWith('image/')) {
          const compressionOptions =
            getCompressionOptionsBySize(normalizedFile);
    
          finalFile = await compressImage(
            normalizedFile,
            compressionOptions
          );
        }
    
        return new Promise(resolve => {
          setCurrentFile(finalFile);
          setCurrentFileName(fileName);
          setPreviewImage(URL.createObjectURL(finalFile));
          setResolvePromise(() => resolve);
    
          const modalEl = document.getElementById('imagePreviewModal');
          if (modalEl) {
            const modal = new Modal(modalEl);
            modal.show();
          }
        });
      },
    
      downloadFile: async file => {
        if (!file?.url) throw new Error('Invalid file or missing URL');
        return Promise.resolve(file);
      }
    }).current;
    
    

  const cleanupState = () => {
    setCurrentFile(null);
    setCurrentFileName("");
    // setPreviewImage('')
    setResolvePromise(null);
  };

  const handleSkip = async () => {
    if (!currentFile || !resolvePromise) return;

    const base64 = await fileToBase64(currentFile);

    resolvePromise({
      storage: "base64",
      name: currentFileName,
      size: currentFile.size,
      type: currentFile.type,
      url: base64,
    });

    // ✅ Hide Bootstrap modal
    const modalEl = document.getElementById("imagePreviewModal");
    if (modalEl) {
      const modal = Modal.getInstance(modalEl);
      if (modal) modal.hide();
    }
      // Clear user comment
      setUserComment("");

    // For Site Image commented outside image
    // cleanupState();
    // setPreviewImage("");
  };

  // 🧠 Handle Analyze
  const handleAnalyze = async () => {
    if (!currentFile || !resolvePromise) return;

    try {
      const formData = new FormData();
      formData.append("title", `Inspection Defect - ${currentFile.name}`);
      formData.append("uploaded_file", currentFile);
      formData.append("user_comment", userComment || "Analyse the image.");
      formData.append("defect_type", "temporary");

      // 🧠 Step 1: Send to AI
      const result = await analyzeDefectWizards(formData);
      const defectDetails = await getDefectWizardById(result?.data?.id);
      

      // 🧠 Step 2: Extract analysis
      const analysisText =
        defectDetails?.data?.report?.report_data || "No Observation Found.";

      // 🧠 Step 3: Convert image to base64 (for preview & Form.io)
      const base64 = await fileToBase64(currentFile);

      // 🧠 Step 4: Store latest result globally
      setLastAnalysis({
        image: base64,
        text: analysisText,
      });

      setPreviewImage(base64);
      setAnalyzedText(analysisText);

      // ✅ Step 5: Resolve Form.io upload promise (this was missing!)
      resolvePromise({
        storage: "base64",
        name: currentFile.name,
        size: currentFile.size,
        type: currentFile.type,
        url: base64,
      });
      setUserComment(""); // Clear the textarea
      // 🧠 Step 6: Close preview modal
      const previewModalEl = document.getElementById("imagePreviewModal");
      if (previewModalEl) {
        const previewModal =
          Modal.getInstance(previewModalEl) || new Modal(previewModalEl);
        previewModal.hide();
      }

      // 🧠 Step 7: Open AI analysis modal
      setTimeout(() => {
        const analysisModalEl = document.getElementById("analysisPreviewModal");
        if (analysisModalEl) {
          const analysisModal = new Modal(analysisModalEl);
          analysisModal.show();
        }
      }, 400);
    } catch (err) {
      console.error("❌ Error during analysis:", err);
      showToast("error", "Error while analyzing image.");
    }
  };

  // ✅ submit full template (meta + form schema)
  // const handleSubmit = async (submission: any) => {
  //   console.log('Final Form Submission:', submission.data)

  //   try {
  //     const payload = {
  //       ...templateData,
  //       form_data: submission.data
  //     }

  //     const response = await InspectionService.startInspection(payload)

  //     if (response.status === 200) {
  //       showToast('success', 'Inspection saved successfully')
  //       const saveButtons = document.querySelectorAll('button')
  //       setTimeout(() => {
  //         saveButtons.forEach(btn => {
  //           const spinner = btn.querySelector('.fa-refresh')
  //           if (spinner) {
  //             spinner.classList.remove('fa-spin')
  //             spinner.remove()
  //           }
  //         })
  //       }, 200)
  //       return submission
  //     } else {
  //       showToast('error', 'Error saving inspection')
  //     }
  //   } catch (error: any) {
  //     console.error('Error submitting form:', error)
  //     showToast('error', error?.message || 'Submission failed')
  //   }
  // }

  // Action Creation Start

  // ✅ Fetch users
  const fetchUsers = async () => {
    try {
      const response = await UserService.getUsersForAction();
      if (response?.data) {
        setUsers(response.data);
      }
    } catch (err: any) {
      showToast("error", err.message || "Failed to fetch users");
    }
  };

  // ✅ Fetch sites
  const getAllSites = async () => {
    try {
      const response = await SiteService.getSites({
        page: 1,
        page_size: 100,
        search: "",
      });

      if (response?.data?.results) {
        setSites(response.data.results);
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message || err.message || "Failed to fetch sites";
      showToast("error", errorMsg);
    }
  };

  useEffect(() => {
    fetchUsers();
    getAllSites();
  }, []);

  // ✅ Validation
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!title.trim()) newErrors.title = "Title is required";
    if (!description.trim()) newErrors.description = "Description is required";
    if (!priority) newErrors.priority = "Priority is required";
    if (!status) newErrors.status = "Status is required";
    if (!dueDate) newErrors.dueDate = "Due date is required";
    if (!assignees.length)
      newErrors.assignees = "At least one assignee is required";
    // if (!siteAddress) newErrors.siteAddress = "Site address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Handle submit
  const handleActionSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    const { gridKey, rowId } = selectedRow

    // 🔎 Find matching row
    const row = Array.isArray(formValues[gridKey])
      ? formValues[gridKey].find((r: any) => r.rowId === rowId)
      : null

    const fileObj = row?.file?.[0] || null

    // 🔁 Convert base64 → Blob
    const base64ToBlob = (base64: string) => {
      const arr = base64.split(',')
      const mime = arr[0].match(/:(.*?);/)?.[1]
      const bstr = atob(arr[1])
      let n = bstr.length
      const u8arr = new Uint8Array(n)

      while (n--) {
        u8arr[n] = bstr.charCodeAt(n)
      }

      return new Blob([u8arr], { type: mime })
    }

    // 📦 Build FormData
    const formData = new FormData()
    formData.append('action_title', title)
    formData.append('description', description)
    formData.append('priority', priority)
    formData.append('status', status)
    formData.append('due_date', dueDate)
    formData.append('assignees', assignees[0])
    formData.append('site_address', siteAddress)
    formData.append('inspection', inspectionId)

    // 🖼 Attach image as binary
    if (fileObj?.url) {
      const blob = base64ToBlob(fileObj.url)
      const file = new File([blob], fileObj.originalName, {
        type: fileObj.type
      })

      formData.append('image', file) // ✅ binary image
    }

    try {
      const response = await ActionService.createAction(formData)

      if (response?.status === 201) {
        const newAction = response.data; // 👈 your action ID from API

        showToast("success", "Action created successfully");

        // 🔄 Update EditGrid row with action_id
        setFormValues((prev: any) => {
          const { gridKey, rowId } = selectedRow;

          // Ensure the grid exists and is an array
          const existingGrid = Array.isArray(prev[gridKey])
            ? prev[gridKey]
            : [];

          // ✅ Correct single map
          const updatedGrid = existingGrid.map((row: any) => {
            console.log("Comparing rowId:", row.rowId, "===", rowId);
            if (row.rowId === rowId) {
              console.log("✅ Updating action_id for row:", rowId);
              return { ...row, action_id: newAction.id };
            }
            return row
          })

          return {
            ...prev,
            [gridKey]: updatedGrid
          }
        })

        // 🔒 Close modal
        const modalEl = document.getElementById('createActionModal')
        if (modalEl) {
          const modal = Modal.getInstance(modalEl)
          modal?.hide()
        }

        // 🔁 Reset fields
        setTitle('')
        setDescription('')
        setPriority('')
        setStatus('')
        setDueDate('')
        setAssignees([])
        //setSiteAddress('')
        setErrors({})
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        "Failed to create action";
      showToast("error", errorMsg);
    }
  };

  const openAddActionModal = async () => {
    const modalEl = document.getElementById("createActionModal");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  };

  const inspectionTitle = inspectionData?.title;
  const templateName = inspectionData?.inspection_template?.title;

  type AnalyzedValue = string | number | Record<string, any> | Array<any>;

  const formatKey = (key: string): string => {
    return key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  };

  const renderNestedObject = (obj: Record<string, any>): JSX.Element => (
    <div className="ms-2">
      {Object.entries(obj).map(([key, value]) => (
        <div key={key} className="mb-2">
          <strong className="text-primary">{formatKey(key)}:</strong>
          <div className="ms-2">{renderValue(value)}</div>
        </div>
      ))}
    </div>
  );

  const renderValue = (val: AnalyzedValue): JSX.Element => {
    if (val === null || val === undefined) {
      return <p className="mb-1 text-muted">—</p>;
    }

    if (typeof val === "string" || typeof val === "number") {
      return (
        <p className="mb-1 text-muted" style={{ whiteSpace: "pre-line" }}>
          {String(val)}
        </p>
      );
    }

    if (Array.isArray(val)) {
      return (
        <ul className="ps-3">
          {val.map((item, idx) => (
            <li key={idx}>
              {typeof item === "object"
                ? renderNestedObject(item)
                : String(item)}
            </li>
          ))}
        </ul>
      );
    }

    if (typeof val === "object") {
      return renderNestedObject(val);
    }

    return <p>{String(val)}</p>;
  };

  // OFFLINE IMPLEMENTATION STARTS

  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // ------------------------------
  // ✅ Load draft from IndexedDB on page load
  // ------------------------------
  useEffect(() => {
    (async () => {
      const cached_Current = await localforage.getItem("inspectionForm");
      console.log("🔍 IndexedDB current cache:", cached_Current);
      const cached = await loadOfflineForm();
      if (cached) {
        console.log("🔄 Restored offline draft", cached);
        setFormValues(cached);
      }
    })();
  }, []);

  // ------------------------------
  // ✅ Detect Online / Offline
  // ------------------------------
  // useEffect(() => {
  //   const goOnline = () => setIsOnline(true)
  //   const goOffline = () => setIsOnline(false)

  //   window.addEventListener('online', goOnline)
  //   window.addEventListener('offline', goOffline)

  //   return () => {
  //     window.removeEventListener('online', goOnline)
  //     window.removeEventListener('offline', goOffline)
  //   }
  // }, [])

  // ------------------------------
  // 🔥 Auto-sync if internet comes back
  // ------------------------------
  // useEffect(() => {
  //   if (!isOnline) return

  //   ;(async () => {
  //     const cached: any = await localforage.getItem('inspectionForm')
  //     if (!cached) return

  //     if (cached.synced) {
  //       console.log('✔️ Already synced — skipping')
  //       return
  //     }

  //     if (!isMeaningful(cached)) {
  //       console.log('⛔ Not meaningful — skipping')
  //       return
  //     }

  //     await submitOfflineInspection(cached)
  //   })()
  // }, [isOnline])

  // ------------------------------
  // 🚀 Auto-submit cached data
  // ------------------------------
  // const submitOfflineInspection = async (cached: any) => {
  //   try {
  //     const payload = {
  //       ...templateData,
  //       form_data: cached,
  //       is_sync: true,
  //       localDraftId: cached.localDraftId
  //     }

  //     const res = await InspectionService.startInspection(payload)
  //     console.log('offline_submit_API__')

  //     if (res.status === 200) {
  //       showToast('success', 'Offline inspection synced successfully!')

  //       await localforage.setItem('inspectionForm', {
  //         ...cached,
  //         synced: true, // frontend flag
  //         is_sync: true // DB flag
  //       })
  //     }
  //   } catch (err) {
  //     console.log('❌ Auto sync failed — will retry later')
  //   }
  // }

  const isMeaningful = (data: any): boolean => {
    if (!data) return false;

    return Object.values(data).some((v) => {
      // Arrays must have content
      if (Array.isArray(v)) return v.length > 0;

      // Strings must not be empty
      if (typeof v === "string") return v.trim() !== "";

      // Avoid storing empty booleans
      if (typeof v === "boolean") return v === true;

      // Null or undefined are meaningless
      return v !== null && v !== undefined;
    });
  };

  // ------------------------------
  // 🧠 Capture Form.io changes
  // ------------------------------
  const handleFormChange = async (changedData: any) => {
    if (!changedData?.data) return;

    const updatedData = structuredClone(changedData.data);

    // Add rowId logic for EditGrid rows
    Object.keys(updatedData).forEach((key) => {
      if (Array.isArray(updatedData[key])) {
        updatedData[key] = updatedData[key].map((row: any) => ({
          rowId: row.rowId || crypto.randomUUID(),
          ...row,
        }));
      }
    });

    // BLOCK EMPTY / MEANINGLESS FORMS
    if (!isMeaningful(updatedData)) {
      console.log("⛔ Not saving empty/meaningless form");
      return;
    }

    // Save only meaningful data
    await saveOfflineForm(updatedData, {
      inspectionId,
      templateId,
    });

    setFormValues(updatedData);
  };

  // ------------------------------
  // 🧾 Submit handler (when user clicks Submit button)
  // ------------------------------
  const handleSubmit = async (submission: any) => {
    console.log("Final_Form_Submission__", submission.data);

    try {
      const payload = {
        ...templateData,
        form_data: submission.data,
      };

      const response = await InspectionService.startInspection(payload);

      if (response.status === 200) {
        // Open Detail Success Modal
        if (isOnline) {
          openSubmitDetailModal();
        }

        showToast("success", "Inspection saved successfully");
        const saveButtons = document.querySelectorAll("button");
        setTimeout(() => {
          saveButtons.forEach((btn) => {
            const spinner = btn.querySelector(".fa-refresh");
            if (spinner) {
              spinner.classList.remove("fa-spin");
              spinner.remove();
            }
          });
        }, 200);
        await clearOfflineForm();
        return submission;
      } else {
        showToast("error", "Error saving inspection");
      }
    } catch (error: any) {
      console.error("Error submitting form:", error);
      await saveOfflineForm(submission.data, {
        inspectionId,
        templateId,
      });
      showToast("error", "Failed to submit. Data saved offline.");
      openModalforOfflinemode();
     
    }
  };

  const openSubmitDetailModal = () => {
    const modalEl = document.getElementById("submitDetailModal");
    if (modalEl) {
      const modal = new Modal(modalEl);
      modal.show();
    }
  };

  const openModalforOfflinemode = () => {
    console.log("🔍 Attempting to open offline modal"); // Debug log
    
    const modalEl = document.getElementById("offlineModal");
    if (modalEl) {
      try {
        const modal = new Modal(modalEl);
        modal.show();
      } catch (error) {
        console.error("❌ Error showing modal:", error);
      }
    } else {
      console.error("❌ Modal element 'offlineModal' not found");
    }
  };

 const checkActionRequirements = (rowData: any) => {
  // Check if row has meaningful form data
  const hasFormData = rowData && Object.keys(rowData).some(key => {
    const value = rowData[key];
    if (key === 'rowId' || key === 'file') return false; // Skip rowId and file
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === 'string') return value.trim() !== '';
    return value !== null && value !== undefined;
  });

  // Check if row has uploaded image
  const hasImage = rowData?.file?.[0]?.url;

  if (!hasFormData && !hasImage) {
    return {
      canCreate: false,
      title: 'Complete Requirements First',
      message: 'Before creating an action, please ensure:',
      items: ['Fill out the form fields and Save']
    };
  }

  if (!hasFormData) {
    return {
      canCreate: false,
      title: 'Form Fields Required',
      message: 'Please complete the following:',
      items: ['Fill out all form fields and Save']
    };
  }

  if (!hasImage) {
    return {
      canCreate: false,
      title: 'Image Required',
      message: 'An image is required for action creation:',
      items: ['Upload an image and Save']
    };
  }

  return { canCreate: true };
};

  const goToInspectionReport = (templateId: any,inspectionId:any) => {
    if (!inspectionId && !templateId) return
    const modalEl = document.getElementById("submitDetailModal");
    if (modalEl) {
      const modal = Modal.getInstance(modalEl) || new Modal(modalEl);
      modal.hide();
    }
    navigate(`/inspections/report/${templateId}?inspection_id=${inspectionId}`)
  }

  const isAppleDevice = (): boolean => {
  return /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent);
};

const copyUsingTextarea = (text: string): void => {
  const textarea = document.createElement("textarea");
  textarea.value = text;

  // Required for iOS Safari
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "0";
  textarea.style.opacity = "0";
  textarea.setAttribute("readonly", "");

  document.body.appendChild(textarea);

  textarea.focus();
  textarea.select();

  document.execCommand("copy");
  document.body.removeChild(textarea);
};

const copyText = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && window.isSecureContext && !isAppleDevice()) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // Safari / iOS / fallback
    copyUsingTextarea(text);
    return true;
  } catch {
    return false;
  }
};

  return (
    <div className="main-inner-block">
      <div className="page-head border-bottom pb-3 d-flex align-items-center gap-3 flex-wrap">
        <button
          className="btn btn-secondary back-btn"
          onClick={() => navigate(-1)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </button>
        <p className="page-title">Start Inspection</p>
      </div>

      <div className="row">
        {/* Inspecion Title */}
        <div className="col-12 col-md-4">
          <div className="d-flex flex-column">
            <label htmlFor="description" className="form-label">
              Inspecion Title
            </label>
            <input
              id="description"
              name="description"
              type="text"
              value={inspectionTitle || ""}
              disabled
              placeholder="Enter template description"
              className="form-control"
            />
          </div>
        </div>
        {/* Template Name  */}
        <div className="col-12 col-md-6">
          <div className="d-flex flex-column">
            <label htmlFor="title" className="form-label">
              Template Name <span className="text-danger">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={templateName || ""}
              disabled
              placeholder="Enter template name"
              className="form-control"
            />
          </div>
        </div>
        {/* Create Action Button */}
        {/* <div className='col-12 col-md-2'>
          <div className='d-flex flex-column'>
            <button
              className='btn btn-primary gap-2 d-flex align-items-center text-nowrap'
              onClick={() => openAddActionModal()}
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                fill='currentColor'
                strokeWidth='2'
                width='16'
                height='16'
              >
                <path
                  fill-rule='evenodd'
                  d='M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z'
                  clip-rule='evenodd'
                />
              </svg>
              <span className='btn-text'>Create Action</span>
            </button>
          </div>
        </div> */}
      </div>

      {lastAnalysis.image && lastAnalysis.text && (
        <button
          className="btn btn-outline-secondary mb-3"
          onClick={() => {
            const modalEl = document.getElementById("analysisPreviewModal");
            if (modalEl) {
              const modal = new Modal(modalEl);
              modal.show();
            }
          }}
        >
          View Last Analysis
        </button>
      )}

      {/* Inspection Form Start */}
      <form
        onSubmit={handleSubmit}
        onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
        className="template-form"
      >
        <div className="heading-content">Inspection Form</div>
        <div className="content">
          {/* Inspection Form */}

          {formSchema && Object.keys(formSchema).length > 0 && (
            <Form
              form={formSchema}
              submission={{ data: formValues }}
              onChange={handleFormChange}
              onSubmit={handleSubmit}
              options={
                {
                  noAlerts: true,
                  hideSubmitButton: false,
                  fileService,
                  hooks: {
                    afterSubmit: async (submission: any, next: any) => {
                      console.log(
                        "🟡 EditGrid Save Row or internal submit",
                        submission.data
                      );

                      // 🔥 Save form to IndexedDB even offline
                      await saveOfflineForm(submission.data, {
                        inspectionId,
                        templateId,
                      });

                      next();
                    },
                  },
                } as any
              }
            />
          )}
        </div>

        {/* 🧠 Analysis Result Modal */}
        <div
          className="modal fade"
          id="imagePreviewModal"
          tabIndex={-1}
          aria-labelledby="imagePreviewModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="imagePreviewModalLabel">
                  Preview & Analyze Defect In Image
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body text-center">
                {previewImage ? (
                  <>
                    <img
                      src={previewImage}
                      alt="Preview"
                      className="img-fluid rounded mb-3 border"
                      style={{ maxHeight: "280px", objectFit: "contain" }}
                    />

                    {/* 📝 User Comment Field */}
                    <textarea
                      className="form-control mt-3"
                      rows={3}
                      placeholder="Enter your comment before creating defect..."
                      value={userComment}
                      onChange={(e) => setUserComment(e.target.value)}
                    ></textarea>
                  </>
                ) : (
                  <p>No preview available.</p>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleSkip}
                >
                  Upload
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleAnalyze}
                >
                  Analyse Defect
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Analysis Preview Modal */}
        <div
          className="modal fade"
          id="analysisPreviewModal"
          tabIndex={-1}
          aria-labelledby="analysisResultModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="analysisResultModalLabel">
                  AI Analysis Result
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>

              <div className="modal-body text-center">
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt="Analyzed Preview"
                    className="img-fluid rounded mb-3 border"
                    style={{ maxHeight: "200px", objectFit: "contain" }}
                  />
                ) : (
                  <p>No preview available.</p>
                )}

                
                {analyzedText && (
                  <div className="text-start">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h6 className="fw-bold mb-0">AI Analysis:</h6>

                      <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={async (e) => {
                            e.preventDefault();

                            let textToCopy = "";

                            if (typeof analyzedText === "object") {
                              textToCopy = Object.entries(analyzedText)
                                .map(([key, value]) => {
                                  return `${key.replace(/_/g, " ").toUpperCase()}\n${value}`;
                                })
                                .join("\n\n--------------------\n\n");
                            } else {
                              textToCopy = String(analyzedText);  
                            }

                            await navigator.clipboard.writeText(textToCopy);
                            setCopied(true);
                            setTimeout(() => setCopied(false), 15000);
                          }}
                        >
                          {copied ? "Copied ✓" : "Copy Analysis"}
                        </button>

                    </div>
                    {copied && (
                    <div
                      style={{
                        marginTop: '12px',
                        fontSize: '15px',          // ⬆ bigger text
                        lineHeight: '1.6',         // ⬆ better readability
                        color: '#166534',
                        backgroundColor: '#f0fdf4',
                        border: '1px solid #86efac',
                        padding: '14px 16px',      // ⬆ more breathing space
                        borderRadius: '8px',
                        maxWidth: '520px',         // ⬆ wider box
                        width: '100%'
                      }}
                    >
                      <strong style={{ fontSize: '16px' }}>
                        Analysis copied to your clipboard successfully.
                      </strong>
                      <br />
                      Paste it into the <strong>Note</strong> field if you want it included in
                      the final report. If this is a defect, make sure{' '}
                      <strong>“Defect?”</strong> is set to <strong>True</strong>.
                    </div>
                  )}

                    <div className="mt-2">
                      {Object.entries(analyzedText).map(([key, value]) => (
                        <div key={key} className="mb-4">
                          <h6 className="fw-bold text-primary">
                            {formatKey(key)}
                          </h6>
                          {renderValue(value)}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
      {/* Inspection Form End */}

      {/* Action Modal Create*/}
      <div
        className="modal fade"
        id="createActionModal"
        tabIndex={-1}
        aria-labelledby="editActionLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered viewaction-modal">
          <div className="modal-content">
            <form onSubmit={handleActionSubmit}>
              <div className="modal-header">
                <h4 className="modal-title fs-5" id="exampleModalLabel">
                  Create Action
                </h4>
              </div>

              <div className="modal-body">
                {selectedRow?.rowData?.file?.[0]?.url && (
                <div className="mb-3 d-flex flex-column" >
                  <label className="form-label">Attached Image</label>
                  <div className="border rounded p-2 text-center">
                    <img
                      src={selectedRow.rowData.file[0].url}
                      alt="Action attachment"
                      className="img-fluid rounded"
                      style={{ maxHeight: "200px", objectFit: "contain" }}
                    />
                  </div>
                </div>
              )}
                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Action Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter action title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                  {errors.title && (
                    <small className="text-danger">{errors.title}</small>
                  )}
                </div>

                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    placeholder="Description here..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  {errors.description && (
                    <small className="text-danger">{errors.description}</small>
                  )}
                </div>

                <div className="row mb-3 align-items-center">
                  <div className="col-3">
                    <label htmlFor="">Priority</label>
                  </div>
                  <div className="col-9">
                    <select
                      className="form-control"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                    >
                      <option value="">Select priority</option>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                    {errors.priority && (
                      <small className="text-danger">{errors.priority}</small>
                    )}
                  </div>
                </div>

                <div className="row mb-3 align-items-center">
                  <div className="col-3">
                    <label htmlFor="">Status</label>
                  </div>
                  <div className="col-9">
                    <select
                      className="form-control"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="">Select status</option>
                      <option value="Pending">Pending</option>
                      <option value="In-progress">In-progress</option>
                      { /*<option value="Completed">Completed</option>*/}
                    </select>
                    {errors.status && (
                      <small className="text-danger">{errors.status}</small>
                    )}
                  </div>
                </div>

                <div className="row mb-3 align-items-center">
                  <div className="col-3">
                    <label htmlFor="">Due Date</label>
                  </div>
                  <div className="col-9">
                    <div className="position-relative">
                      <input
                        type="date"
                        className="form-control pe-5"
                        value={dueDate}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setDueDate(e.target.value)}
                        ref={(input) => {
                          if (input) {
                            (window as any).dueDateInput = input;
                          }
                        }}
                      />
                      <span
                        className="position-absolute top-50 end-0 translate-middle-y pe-3 cursor-pointer"
                        onClick={() => {
                          const input = (window as any).dueDateInput;
                          if (input) input.showPicker();
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                          />
                        </svg>
                      </span>
                    </div>
                    {errors.dueDate && (
                      <small className="text-danger">{errors.dueDate}</small>
                    )}
                  </div>
                </div>

                <div className="row mb-3 align-items-center">
                  <div className="col-3">
                    <label htmlFor="">Assignees</label>
                  </div>
                  <div className="col-9">
                    <select
                      className="form-control"
                      value={assignees}
                      onChange={(e) =>
                        setAssignees(
                          Array.from(
                            e.target.selectedOptions,
                            (option) => option.value
                          )
                        )
                      }
                    >
                      <option value="">Select assignee</option>
                      {users.map((user) => (
                        <option key={user.id} value={user.id}>
                          {user.name}
                        </option>
                      ))}
                    </select>
                    {errors.assignees && (
                      <small className="text-danger">{errors.assignees}</small>
                    )}
                  </div>
                </div>

                {/* Site Address Field */}
                {/* <div className="row mb-3 align-items-center">
                  <div className="col-3">
                    <label htmlFor="">Site Address</label>
                  </div>
                  <div className="col-9">
                    <select
                      className="form-control"
                      value={siteAddress}
                      onChange={(e) => setSiteAddress(e.target.value)}
                    >
                      <option value="">Select site address</option>
                      {sites.map((site) => (
                        <option key={site.id} value={site.id}>
                          {site?.site_address?.street_address}
                          {site?.site_address?.suburb},
                          {site?.site_address?.state},
                          {site?.site_address?.postcode}
                        </option>
                      ))}
                    </select>
                    {errors.siteAddress && (
                      <small className="text-danger">
                        {errors.siteAddress}
                      </small>
                    )}
                  </div>
                </div> */}
              </div>

              <div className="modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3 bt">
                <button type="submit" className="btn btn-primary">
                  Create
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Action Modal View*/}
      <div
        className="modal fade"
        id="viewActionModal"
        tabIndex={-1}
        aria-labelledby="viewactionLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered viewaction-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title fs-5" id="exampleModalLabel">
                View Action
              </h4>
              {/* <a href='#' style={{ color: 'var(--text-primary)' }}>
                View Details
              </a> */}
            </div>
            <div className="modal-body">
              {selectedAction?.image && (
                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Attached Image</label>
                  <div className="border rounded p-2 text-center">
                    <img
                      src={selectedAction.image}
                      alt="Action attachment"
                      className="img-fluid rounded"
                      style={{ maxHeight: "200px", objectFit: "contain" }}
                    />
                  </div>
                </div>
              )}
              <div>
                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Action Title</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter action title"
                    value={selectedAction?.action_title}
                    required
                  />
                </div>
                <div className="mb-3 d-flex flex-column">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    placeholder="Description here..."
                    id="floatingTextarea"
                    value={selectedAction?.description}
                  ></textarea>
                </div>
                <div className="row mb-3">
                  <div className="col-3">
                    <label htmlFor="">Priority</label>
                  </div>
                  <div className="col-9">
                    <p className="action-text d-flex gap-2 align-items-center">
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          width="12"
                          height="12"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
                          />
                        </svg>
                      </span>
                      {selectedAction?.priority}
                    </p>
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-3">
                    <label htmlFor="">Status</label>
                  </div>
                  <div className="col-9">
                    <p className="action-text d-flex gap-2 align-items-center">
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          width="12"
                          height="12"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                          />
                        </svg>
                      </span>
                      {selectedAction?.status}
                    </p>
                  </div>
                </div>
                <div className=" row mb-3">
                  <div className="col-3">
                    <label htmlFor="">Due Date</label>
                  </div>
                  <div className="col-9">
                    <p className="action-text d-flex gap-2 align-items-center">
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          width="12"
                          height="12"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                          />
                        </svg>
                      </span>
                      {selectedAction?.due_date
                        ? new Date(
                            selectedAction?.due_date
                          ).toLocaleDateString()
                        : "—"}
                    </p>
                  </div>
                </div>
                <div className=" row mb-3">
                  <div className="col-3">
                    <label htmlFor="">Assignees</label>
                  </div>
                  <div className="col-9">
                    <p className="action-text d-flex gap-2 align-items-center">
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          width="12"
                          height="12"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                          />
                        </svg>
                      </span>
                      {selectedAction?.assignee_name}
                    </p>
                  </div>
                </div>
                <div className=" row">
                  <div className="col-3">
                    <label htmlFor="">Site Address</label>
                  </div>
                  <div className="col-9">
                    <p className="action-text d-flex gap-2 align-items-center">
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          width="12"
                          height="12"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                          />
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                          />
                        </svg>
                      </span>
                      {
                        selectedAction?.site_address_details?.site_address
                          ?.street_address
                      }
                      {
                        selectedAction?.site_address_details?.site_address
                          ?.suburb
                      }
                      ,
                      {
                        selectedAction?.site_address_details?.site_address
                          ?.state
                      }
                      ,
                      {
                        selectedAction?.site_address_details?.site_address
                          ?.postcode
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3">
              <button
                type="button"
                className="btn btn-secondary"
                // onClick={handleLogout}
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* After Submit Success Modal */}
      <div
        className="modal fade"
        id="submitDetailModal"
        tabIndex={-1}
        aria-labelledby="submitDetailLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header border-0">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body text-center px-4">
              {/* Icon */}
              <div className="mx-auto mb-3">
                <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#FFF4E5" />
                  <path
                    d="M9.5 12.5L11 14L14.5 10.5"
                    stroke="#F97316"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Text */}
              <h5 className="fw-semibold mb-2">
                Submission Successful
              </h5>

              <p className="text-muted mb-3">
                Your form has been submitted successfully and all required fields
                have been completed correctly.
              </p>
                  
              <p className="text-muted mb-0">
                You can now generate the inspection report to review your data
                and see the latest updates.
              </p>

              <div className="d-flex justify-content-center">
              <div className="border-blk mb-0 mt-2 p-2" style={{
                borderRadius: '8px',
                backgroundColor: '#fff3cd',
                color: '#856404',
                fontSize: '13px',
                lineHeight: '1.4',
                maxWidth: '100%',
                wordWrap: 'break-word',
              }}>
                <div className="align-items-start d-flex justify-content-between" data-hide-in-pdf="true">
                  <h6 className="mb-0">
                    ⓘ The report you are generating is AI-Generated and intended to support your work. Please review and confirm the information before finalizing.
                  </h6>
                </div>
                </div>
            </div> 
            </div>

            <div className="modal-footer border-0 d-flex justify-content-center gap-3 pb-4">
              <button
                type="button"
                className="btn btn-outline-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => goToInspectionReport(templateId,inspectionId)}
              >
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/*After Submit Offline Success Model   */}
      <div
        className="modal fade"
        id="offlineModal"
        tabIndex={-1}
        aria-labelledby="submitDetailLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header border-0">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body text-center px-4">
              {/* Icon */}
              <div className="mx-auto mb-3">
                <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#FFF4E5" />
                  <path
                    d="M9.5 12.5L11 14L14.5 10.5"
                    stroke="#F97316"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Text */}
              <h5 className="fw-semibold mb-2">
                Form Submitted Successfully
              </h5>

              <p className="text-muted mb-3">
                Your form has been submitted and saved on your device.
              </p>

              <p className="text-muted mb-0">
                Since you are currently offline, your information has been stored
                safely and will be automatically uploaded once you connect to the
                internet. No action is required from your side.
              </p>
            </div>

            <div className="modal-footer border-0 d-flex justify-content-center pb-4">
              <button
                type="button"
                className="btn btn-outline-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Requirements Modal - Shows specific messages */}
      <div
        className="modal fade"
        id="requirementsModal"
        tabIndex={-1}
        aria-labelledby="requirementsLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="requirementsLabel">
                {requirementMessage.title}
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body text-center">
              <div className="mb-3">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill="#FEF3C7" />
                  <path
                    d="M12 8v4M12 16h.01"
                    stroke="#F59E0B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h6 className="fw-semibold mb-2">Action Cannot Be Created</h6>
              <p className="text-muted mb-3">
                {requirementMessage.message}
              </p>
              <ul className="text-start text-muted mb-0">
                {requirementMessage.items.map((item, index) => (
                  <li key={index}><b>{item}</b></li>
                ))}
              </ul>
            </div>
            <div className="modal-footer d-flex justify-content-center">
              <button
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      </div>



    </div>
  );
};
