// PaymentSuccessModal.tsx
import React from "react";
import { useUser } from "../../../context/UserContext";

interface SubscriptionData {
  id: string;
  stripe_price_id: string;
  name: string;
  price: number;
  plan_type?: string;
}

interface PaymentSuccessModalProps {
  show: boolean;
  onClose: () => void;
  planData: SubscriptionData | null;
}


const PaymentSuccessModal: React.FC<PaymentSuccessModalProps> = ({ show, onClose,planData }) => {
  
  if (!show) return null;

  const isOrganizationPlan = planData?.plan_type === "enterprise";

  return (
    <>
      <div className="modal d-block" tabIndex={-1} role="dialog">
        <div className="modal-dialog modal-dialog-centered modal-md"> {/* Changed to modal-md for smaller size */}
          <div
            className="modal-content rounded-4 shadow-lg border-0 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
            }}
          >
            {/* Header */}
            <div className="modal-header border-0 pt-3 pb-0 position-relative d-flex flex-column align-items-center">
             <div style={{ marginBottom: '4px' }}>
              <svg width='80' height='80' viewBox='0 0 24 24' fill='none'>
                <circle cx='12' cy='12' r='12' fill='#FFF4E5' />
                <path
                  d='M9.5 12.5L11 14L14.5 10.5'
                  stroke='#F97316'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </div>
              <div className="d-flex align-items-center justify-content-center gap-2 mb-1">
                <h3 className="fw-bold text-dark mb-0" style={{ fontSize: "1.6rem" }}>
                  Payment Successful!
                </h3>
                
              </div>

              <p className="text-muted mb-0" style={{ fontSize: "1.0rem" }}>
                Your subscription is now active
              </p>

              <button
                type="button"
                className="btn-close position-absolute top-0 end-0 m-3"
                onClick={onClose}
                aria-label="Close"
              />
            </div>

            {/* Body */}
            <div className="modal-body px-4 px-md-5 pb-4">
              <div className="text-center mb-3">
                <p className="text-muted fw-medium" style={{ fontSize: "1rem" }}>
                  You're all set! You now have access to:
                </p>
              </div>

              {/* Features Grid - now includes Reports & Admin */}
              <div className="row g-0" >
                {/* Core Features */}
                <div className="col-12 col-md-6">
                  <div className="d-flex align-items-start feature-card p-3 rounded-3 bg-white shadow-sm border border-light h-100">
                    <i className="fas fa-layer-group text-success fs-4 me-3 mt-1 flex-shrink-0" />
                    <div>
                      <h6 className="fw-semibold mb-1">Custom Templates</h6>
                      <p className="text-muted small mb-0">
                        Access ready-made templates and create your own
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-md-6">
                  <div className="d-flex align-items-start feature-card p-3 rounded-3 bg-white shadow-sm border border-light h-100">
                    <i className="fas fa-clipboard-check text-success fs-4 me-3 mt-1 flex-shrink-0" />
                    <div>
                      <h6 className="fw-semibold mb-1">Smart Inspections</h6>
                      <p className="text-muted small mb-0">
                        Create, track and manage inspections and actions efficiently
                      </p>
                    </div>
                  </div>
                </div>

                {/* New: Reports Section */}
                <div className="col-12 col-md-6">
                  <div className="d-flex align-items-start feature-card p-3 rounded-3 bg-white shadow-sm border border-light h-100">
                    <i className="fas fa-file-alt text-success fs-4 me-3 mt-1 flex-shrink-0" />
                    <div>
                      <h6 className="fw-semibold mb-1">Reports</h6>
                      <p className="text-muted small mb-0">
                       Generate, View, Download, and Share detailed reports
                      </p>
                    </div>
                  </div>
                </div>

                {/* New: Admin Section (always visible but with note) */}
                {isOrganizationPlan &&(
                <div className="col-12 col-md-6">
                  <div className="d-flex align-items-start feature-card p-3 rounded-3 bg-white shadow-sm border border-light h-100">
                    <i className="fas fa-user-cog text-success fs-4 me-3 mt-1 flex-shrink-0" />
                    <div>
                      <h6 className="fw-semibold mb-1">Admin Tools</h6>
                      <p className="text-muted small mb-0">
                        Manage users, roles, sites, and many more...
                      </p>
                    </div>
                  </div>
                </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="modal-footer border-0 pt-0 pb-4 justify-content-center" >
              <button
                className="btn btn-primary px-5 py-2 rounded-pill fw-semibold shadow-sm"
                onClick={onClose}
                style={{
                  fontSize: "1.05rem",
                  background: "linear-gradient(90deg, #0d6efd, #0b5ed7)",
                }}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="modal-backdrop fade show" />
    </>
  );
};

export default PaymentSuccessModal;