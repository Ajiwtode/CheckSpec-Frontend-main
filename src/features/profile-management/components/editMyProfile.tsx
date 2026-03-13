import { Profiler, useEffect, useState } from "react";
import profile from "../../../assets/images/profile.png";
import { UserService } from "../../user-management/services/userApis";
import { showToast } from "../../../utils/toastr/ToastNotification";
import { useNavigate } from "react-router-dom";

export const EditMyProfile = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loginUserId, setLoginUserId] = useState("");
  const [avatarVersion, setAvatarVersion] = useState(0);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    phone: "",
    avatar: "",
    is_active: true,
  });

  // ✅ Fetch User
  const getUserDetail = async (userId: string) => {
    try {
      const response = await UserService.getUserDetailById(userId);

      const user = response?.data?.user;
      const profile = response?.data?.profile; // ← This has full URL!

      if (user && profile) {
        setFormData({
          firstName: user.first_name || "",
          lastName: user.last_name || "",
          email: user.email || "",
          role: user.role || "",
          phone: profile.phone || "",
          avatar: profile.avatar || "", // ← FULL URL HERE
          is_active: user.is_active,
        });
      }
    } catch (error: any) {
      showToast(
        "error",
        error?.response?.data?.message || "Failed to fetch user"
      );
    }
  };

  useEffect(() => {
    const userDetail = localStorage.getItem("userDetail");
    if (userDetail) {
      const parsed = JSON.parse(userDetail);
      if (parsed?.id) {
        getUserDetail(parsed.id);
        setLoginUserId(parsed.id);
      }
    }
  }, []);

  // ✅ Input Change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ✅ Validation
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(formData.phone))
      newErrors.phone = "Enter valid 10-digit number";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Submit
  const handleUpdate = async () => {
    try {
      if (!validateForm()) return;

      const payload = new FormData();
      payload.append("first_name", formData.firstName);
      payload.append("last_name", formData.lastName);
      payload.append("phone", formData.phone);
      payload.append("is_active", formData?.is_active?1:0);

      if (avatarFile) {
        URL.revokeObjectURL(formData.avatar); // revoke the old preview URL
        payload.append("avatar", avatarFile);
        setAvatarFile(null);
      }

      // Optional: handle remove avatar
      if (formData.remove_avatar) {
        payload.append("avatar", ""); // clears avatar on backend-side
      }

      const response = await UserService.updateUser(loginUserId, payload);

      if (response) {
        showToast("success", "Profile updated successfully");
        setAvatarVersion((prev) => prev + 1);

        // THIS IS THE KEY LINE YOU WERE MISSING
        await getUserDetail(loginUserId); // Re-fetch fresh data including new avatar URL

        // Optional: clean up object URL to prevent memory leak
        if (avatarFile) {
          URL.revokeObjectURL(URL.createObjectURL(avatarFile));
          setAvatarFile(null); // clear preview file
        }

        // Reset remove flag
        setFormData((prev) => ({ ...prev, remove_avatar: false }));
      }
    } catch (error: any) {
      showToast("error", error?.response?.data?.message || "Update failed");
    }
  };

  const [avatarFile, setAvatarFile] = useState<File | null>(null); // ✅ binary file

  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file: File) => {
    setAvatarFile(file); // keep binary
    setFormData({ ...formData, avatar: URL.createObjectURL(file) }); // for preview
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  useEffect(() => {
    return () => {
      if (avatarFile) {
        URL.revokeObjectURL(avatarFile as any);
      }
    };
  }, [avatarFile]);

  return (
    <div className="my-profile">
      <div className="page-head d-flex align-items-center gap-3 flex-wrap">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-secondary back-btn"
        >
          {/* Back Arrow SVG */}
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
        <p className="page-title">Profile Details</p>
      </div>

      {/* Profile Image Block */}
      <div className="border-blk justify-content-between align-items-center gap-3 d-flex flex-wrap p-4">
        <div
          className={`d-flex align-items-center flex-wrap profile-img-block justify-content-center 
    ${dragActive ? "border border-primary bg-light" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setDragActive(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setDragActive(false);
          }}
          onDrop={handleDrop}
        >
          <div className="position-relative">
            <img
              src={
                avatarFile
                  ? URL.createObjectURL(avatarFile)
                  : formData.avatar
                  ? `${formData.avatar}?v=${avatarVersion}`
                  : profile
              }
              alt="profile"
              className="profile-preview"
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />

            {/* Upload Button */}
            <label className="btn btn-primary profile-edit-btn p-0 position-absolute">
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileSelect}
              />
              <svg
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                />
              </svg>
            </label>
          </div>

          <div className="d-flex flex-column">
            <p className="mb-3 name">
              {formData?.firstName} &nbsp;<span>({formData.role})</span>
            </p>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setAvatarFile(null);

                setFormData((prev) => ({
                  ...prev,
                  avatar: null,
                  remove_avatar: true,
                }));
              }}
            >
              Remove Photo
            </button>
          </div>
        </div>
      </div>

      {/* Details Form */}
      <div className="border-blk profile-detail-block p-4">
        <div className="row">
          {/* First Name */}
          <div className="col-12 col-md-4">
            <div className="d-flex flex-column">
              <label className="form-label">First Name</label>
              <input
                type="text"
                name="firstName"
                placeholder="Enter your first name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              {errors.firstName && (
                <small className="text-danger">{errors.firstName}</small>
              )}
            </div>
          </div>

          {/* Last Name */}
          <div className="col-12 col-md-4">
            <div className="d-flex flex-column">
              <label className="form-label">Last Name</label>
              <input
                type="text"
                name="lastName"
                placeholder="Enter your last name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
              {errors.lastName && (
                <small className="text-danger">{errors.lastName}</small>
              )}
            </div>
          </div>

          {/* Work Email (readonly) */}
          <div className="col-12 col-md-4">
            <div className="d-flex flex-column">
              <label className="form-label">Work Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                readOnly
              />
            </div>
          </div>

          {/* Organization Name (not in payload yet, kept as-is) */}
          {/* <div className='col-12 col-md-4'>
            <div className='d-flex flex-column'>
              <label className='form-label'>Organization name</label>
              <input
                type='text'
                name='organization'
                placeholder='Enter your organization name'
              />
            </div>
          </div> */}

          {/* Role (readonly) */}
          <div className="col-12 col-md-4">
            <div className="d-flex flex-column">
              <label className="form-label">Role</label>
              <input type="text" name="role" value={formData.role} readOnly />
            </div>
          </div>

          {/* Phone */}
          <div className="col-12 col-md-4">
            <div className="d-flex flex-column">
              <label className="form-label">Contact No.</label>
              <input
                type="text"
                name="phone"
                placeholder="Enter your phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              {errors.phone && (
                <small className="text-danger">{errors.phone}</small>
              )}
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="d-flex justify-content-end">
          <button
            className="btn btn-primary gap-2 d-flex align-items-center"
            onClick={handleUpdate}
          >
            {/* Save Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
              />
            </svg>
            Update
          </button>
        </div>
      </div>
    </div>
  );
};
