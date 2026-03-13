import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import { AuthService } from "../../services/authApi";
import { showToast } from "../../../../utils/toastr/ToastNotification";
import logo from "../../../../assets/images/Logo.svg";
import styles from '../../../../assets/styles/auth.module.scss'

export const ForgotPasswordPage = () => {
  const [formData, setFormData] = useState({ email: "" });
  const [errors, setErrors] = useState<{ email?: string }>({});
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear error on typing
  };

  const validateForm = () => {
    let newErrors: typeof errors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await AuthService.forgotPassword(formData);

      if (response?.data) {
        showToast("success", response?.message || "Reset link sent!");
        navigate("/login");
      } else {
        showToast("error", response?.message || "Request failed");
      }
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message || error.message || "Request failed";
      showToast("error", errorMsg);
    }
  };

  return (
    <div className="container-fluid min-vh-100 p-0 d-flex align-items-center justify-content-center">
      <div className="row w-100 min-vh-100">
        {/* Left Image Section */}
        <div className={`col-12 col-md-6 align-items-center justify-content-start position-relative ${styles.loginBanner}`} />

        {/* Right Form Section */}
        <div className="col-12 col-md-6">
          <div className="row h-100 d-flex align-items-center justify-content-center">
            <div className="col-12 col-md-8 p-4">
              <div className={`text-center ${styles.loginTop}`}>
                <img
                  src={logo}
                  alt="CheckSpec Logo"
                  style={{ maxWidth: "150px" }}
                  className="mb-3"
                />
                <div className="mt-3">
                  <h3>Forgot Password</h3>
                  <p className="mb-0">Enter your email to reset your password</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mb-4">
                {/* Email */}
                <div className="mb-4">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Send Reset Link
                </button>
              </form>

              <p className={`${styles.loginBottomText} text-center m-0`}>
                Already have an account?{" "}
                <Link
                  to="/login"
                  style={{ color: "#FB650E", textDecoration: "none" }} // orange color
                >
                  Login
                </Link>{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
