// src/app/router/AppRouter.tsx
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { Suspense, lazy, type JSX } from "react";

import ProtectedRoute from "./ProtectedRoute";

// Auth pages
import Login from "../../pages/login";
import SignUp from "../../pages/signup";
import SetupPassword from "../../pages/setuppassword"
import ForgotPassword from "../../pages/forgotPassword";
import ResetPassword from "../../pages/resetPassword";

// Fallback
import NotFoundPage from "../../pages/NotFound";
import PublicRoute from "./PublicRoute";
import Layout from "../../components/layout/Layout";
import AdminRoute from "./AdminRoute";
import InspectionTypeMaster from "../../pages/inspectionType";
import ViewSite from "../../pages/viewSite";
import UpdateSite from "../../pages/updateSite";
import CreateInspection from "../../pages/createInspection";
import CreateUser from "../../pages/createUser";
import ViewInspection from "../../pages/viewInspectionPage";
import UpdateInspection from "../../pages/updateInspection";
import { BarcodeManagement } from "../../features/barcode-management/index";
import StartInspectionPage from "../../pages/startInspection";
import PaymentDetails from "../../features/purchase-plan/components/paymentDetails";
import ProductCompliance from "../../features/barcode-management/ProductCompliance";
import InspectionReport from "../../pages/inspectionReport";
import { TransactionHistory } from "../../features/transactionHistory";
import Index from "../../features/landing/Index";
import PrivacyPolicy from "@/pages/privacyPolicy";
import LicenseAgreement from "@/pages/LicenseAgreement";
import TermsAndConditions from "@/pages/TermsAndConditions";
import OganizationDetail from "@/pages/orgDetail";
import AnalyticsManagement from "@/pages/analytics";
import LoginActivityPage from "@/pages/loginActivity";
import ViewshareAction from "@/features/actions/components/ViewshareAction";
import { SetupPasswordMessage } from "@/features/auth/components/setup-password-msg/setupPasswordMsg";

// Lazy-loaded protected pages (scales better for large apps)
const DashboardPage = lazy(() => import("../../pages/dashboard"));
const MyProfile = lazy(() => import("../../pages/myProfile"));
const EditMyProfile = lazy(() => import("../../pages/editMyProfile"));
const UserList = lazy(() => import("../../pages/userList"));
const EditUserRecord = lazy(() => import("../../pages/editUser"));
const UserView = lazy(() => import("../../pages/viewUser"));
const CreateTemplatePage = lazy(() => import("../../pages/createTemplate"));
const ListTemplate = lazy(() => import("../../pages/listTemplate"));
const EditTemplate = lazy(() => import("../../pages/updateTemplate"));
const PreviewTemplate = lazy(() => import("../../pages/viewTemplate"));
const RoleManagement = lazy(() => import("../../pages/roleManagement"));
const PlanMaster = lazy(() => import("../../pages/subscriptionPlan"));
const CreateSite = lazy(() => import("../../pages/createSite"));
const SiteListing = lazy(() => import("../../pages/siteList"));
const InspectionListing = lazy(() => import("../../pages/inspectionListing"));
const ActionManagement = lazy(() => import("../../pages/actions"));
const DefectWizard = lazy(() => import("../../pages/defectWizards"));
const AnalyzeReport = lazy(() => import("../../pages/analyzeReport"));
const ReportManagement = lazy(() => import("../../pages/reports"));
const Barcodes = lazy(() => import("../../pages/barcode"));
const PurchasePlan = lazy(() => import("../../pages/purchasePlan"));
const SubscriptionBilling = lazy(() => import("@/features/purchase-plan/Billing/index"));

const withSuspense = (Component: JSX.Element) => (
  <Suspense fallback={<div>Loading...</div>}>{Component}</Suspense>
);

const router = createBrowserRouter([
  {
    element: <PublicRoute />,  // wrapper
    children: [
      { path: "/", element: <Index /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <SignUp /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "reset-password", element: <ResetPassword /> },
      { path: "setup-password", element:<SetupPassword />},
      { path: "privacy-policy", element: <PrivacyPolicy /> },
      { path: "eula", element: <LicenseAgreement /> },
      { path: "terms", element: <TermsAndConditions /> },
      { path: "setup-password-message", element: <SetupPasswordMessage /> },



    ],
  },
  { path: "share/defect-report/:token", element: <AnalyzeReport /> },
  { path: "share/action-report/:token", element: <ViewshareAction /> },
  // 🔐 Protected Routes (wrapped in Layout)
  {
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { path: "dashboard", element: withSuspense(<DashboardPage />) },
      { path: "analytics", element: withSuspense(<AnalyticsManagement />) },

      // Profile
      { path: "my-profile", element: withSuspense(<MyProfile />) },
      { path: "edit-my-profile", element: withSuspense(<EditMyProfile />) },

      // Template Management
      { path: "templates", element: withSuspense(<ListTemplate />) },
      { path: "templates/create", element: withSuspense(<CreateTemplatePage />) },
      { path: "templates/edit/:id", element: withSuspense(<EditTemplate />) },
      { path: "templates/view/:id", element: withSuspense(<PreviewTemplate />) },

      // Sites
      { path: "sites", element: withSuspense(<SiteListing />) },
      { path: "sites/create", element: withSuspense(<CreateSite />) },
      { path: "sites/view/:id", element: withSuspense(<ViewSite />) },
      { path: "sites/edit/:id", element: withSuspense(<UpdateSite />) },

      // Inspections
      { path: "inspections", element: withSuspense(<InspectionListing />) },
      { path: "inspections/create", element: withSuspense(<CreateInspection />) },
      { path: "inspections/view/:id", element: withSuspense(<ViewInspection />) },
      { path: "inspections/edit/:id", element: withSuspense(<UpdateInspection />) },
      { path: "inspections/start/:id", element: withSuspense(<StartInspectionPage />) },
      { path: "inspections/report/:id", element: withSuspense(<InspectionReport />) },

      // Actions
      { path: "actions", element: withSuspense(<ActionManagement />) },
      { path: "defect-wizards", element: withSuspense(<DefectWizard />) },

      // Reports
      { path: "reports", element: withSuspense(<ReportManagement />) },
      { path: "defect-wizards/:id", element: withSuspense(<AnalyzeReport />) },

      // Other
      { path: "barcodes", element: withSuspense(<BarcodeManagement />) },
      { path: "barcodes/:id", element: withSuspense(<ProductCompliance />) },
      { path: "purchase-plan", element: withSuspense(<PurchasePlan />) },
      { path: "payment", element: withSuspense(<PaymentDetails />) },

      { path: 'transaction-history', element: withSuspense(<TransactionHistory />) },
      { path: 'billing-info', element: withSuspense(<SubscriptionBilling />) },

      {
        element: <AdminRoute />,  // wrapper
        children: [
          // User Management
          { path: "users", element: withSuspense(<UserList />) },
          { path: "users/create", element: withSuspense(<CreateUser />) },
          { path: "users/edit/:id", element: withSuspense(<EditUserRecord />) },
          { path: "users/view/:id", element: withSuspense(<UserView />) },
          { path: 'users/organization-detail/:id', element: withSuspense(<OganizationDetail />) },

          // Master
          { path: "master/roles", element: withSuspense(<RoleManagement />) },
          { path: "master/subscription-plan", element: withSuspense(<PlanMaster />) },
          { path: "master/inspection-type", element: withSuspense(<InspectionTypeMaster />) },
          { path: "master/login-activity", element: withSuspense(<LoginActivityPage />) },
        ],
      },

    ],
  },

  // 404 Catch-All
  { path: "*", element: <NotFoundPage /> },
]);

export const AppRouter = () => <RouterProvider router={router} />;
