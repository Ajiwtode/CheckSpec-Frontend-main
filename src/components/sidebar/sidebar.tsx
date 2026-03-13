import {
  Dashboard,
  Inspection,
  Actions,
  Defectwizard,
  Reports,
  Scan,
  Purchase,
  Admin,
  Template,
  Billing,
} from "../../utils/Icons/Icons";
import logo from "../../assets/images/Logo.svg";
import logoIcon from "../../assets/images/logo-icon.svg";
import "./sidebar.scss";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { UserService } from "../../features/user-management/services/userApis";
import { showToast } from "../../utils/toastr/ToastNotification";
import { subscriptionService } from "../../features/purchase-plan/purchasePlanApi";
import { useUser } from "../../context/UserContext";

interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

export const Sidebar = ({ isCollapsed, toggleSidebar }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { accountType } = useUser();
  const { setAccountType, setHasPurchasedPlan, hasPurchasedPlan } = useUser();

  const [isAdminDropdownOpen, setAdminDropdownOpen] = useState(false);
  const [selectedDropdownItem, setSelectedDropdownItem] = useState<
    string | null
  >(null);

  const [isSuperUser, setSuperUser] = useState(false);
  // const [hasPurchasedPlan, setHasPurchasedPlan] = useState(false)

  const menuItems = [
    {
      name: "Dashboard",
      icon: <Dashboard />,
      path: "/dashboard",
      activePaths: ["/dashboard","/analytics"],
    },
  
    (accountType === "ORG_USER" || isSuperUser || hasPurchasedPlan) && {
      name: "Inspection",
      icon: <Inspection />,
      path: "/inspections",
      activePaths: [
        "/inspections",
      ],
    },
  
    (accountType === "ORG_USER" || isSuperUser || hasPurchasedPlan) && {
      name: "Actions",
      icon: <Actions />,
      path: "/actions",
      activePaths: ["/actions"],
    },

    (accountType === "ORG_USER" || isSuperUser || hasPurchasedPlan) && {
      name: "Reports",
      icon: <Reports />,
      path: "/reports",
      activePaths: [
        "/reports"
      ],
    },
    {
      name: "Defects Wizard",
      icon: <Defectwizard />,
      path: "/defect-wizards",
      activePaths: ["/defect-wizards"],
    },
    {
      name: "Scan",
      icon: <Scan />,
      path: "/barcodes",
      activePaths: ["/barcodes"],
    },
    
    (accountType === 'ORG_USER' || isSuperUser || hasPurchasedPlan) && {
      name: 'Templates',
      icon: <Template />,
      path: '/templates',
      activePaths: [
        "/templates"
      ],
    },

    accountType !== "ORG_USER" && {
      name: "Purchase Plan",
      icon: <Purchase />,
      path: "/purchase-plan",
      activePaths: ["/purchase-plan","/payment"],
    },
    !isSuperUser && accountType === "INDIVIDUAL" && hasPurchasedPlan && {
      name: "Billing Info",
      icon: <Billing />,
      path: "/billing-info",
      activePaths: ["/billing-info"],
    },
    // hasPurchasedPlan && {
    //   name: 'Transaction & Purchase History',
    //   icon: <TransactionHistory />,
    //   path: '/transaction-history'
    // }
  ].filter(Boolean);  

  useEffect(() => {
    const userDetail = localStorage.getItem("userDetail");
    if (userDetail) {
      const parsed = JSON.parse(userDetail);
      console.log(parsed?.is_superuser, "truee__");

      setSuperUser(parsed?.is_superuser);
      if (parsed?.id) {
        getUserDetailByID(parsed?.id);
      }
    }
  }, []);

  const getUserDetailByID = async (id: any) => {
    try {
      const response = await UserService.getUserDetailById(id);
      if (response?.data?.user) {
        const loginUser = response.data.user;

        if (loginUser) {
          if (!loginUser.is_superuser) {
            setAccountType(loginUser.account_type);
            localStorage.setItem(
              "accountType",
              JSON.stringify(loginUser.account_type)
            );
          }

          if (loginUser.active_plan) {
            getPurchasedPlanLoginedUser(loginUser.active_plan?.id);
          } else {
            setHasPurchasedPlan(false);
          }
        }
      } else {
        showToast("error", "Failed to fetch user detail");
      }
    } catch (error: any) {
      showToast(
        "error",
        error?.response?.data?.message || "Failed to fetch user detail"
      );
    }
  };

  const getPurchasedPlanLoginedUser = async (id: any) => {
    try {
      const response = await subscriptionService.getPurchasedPlanById(id);

      if (response?.status === 200) {
        // check if user has purchased an active plan
        const userPurchasePlan = response.data;
        setHasPurchasedPlan(!userPurchasePlan?.is_free_trial); // or use your field name
      } else {
        setHasPurchasedPlan(false);
        showToast("error", "Failed to fetch user detail");
      }
    } catch (error: any) {
      showToast(
        "error",
        error?.response?.data?.message || "Failed to fetch user detail"
      );
    }
  };

  return (
    <div className={`sidebar ${isCollapsed ? "collapsed" : "expanded"}`}>
      <div className="sidebar-inner d-flex flex-column align-items-center">
        <div className="sidebar-logo d-flex align-items-center">
          <div
            className="d-flex align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/dashboard")}
          >
            <img
              src={logo}
              className="logo-full"
              style={{ width: "150px" }}
              alt="logo"
            />
            <img
              src={logoIcon}
              className="logo-half"
              style={{ width: "35px" }}
              alt="logo"
            />
          </div>
          <div
            className="hamburger-icon-sidebar ms-auto"
            onClick={toggleSidebar}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              className="menu-icon"
            >
              <path
                d="M12 0C5.383 0 0 5.383 0 12s5.383 12 12 12 12-5.383 12-12S18.617 0 12 0zm4 17H8a1 1 0 0 1 0-2h8a1 1 0 0 1 0 2zm0-4H8a1 1 0 0 1 0-2h8a1 1 0 0 1 0 2zm0-4H8a1 1 0 0 1 0-2h8a1 1 0 0 1 0 2z"
                fill="#e6e6e6"
              />
            </svg>
          </div>
        </div>

        {/* Menu Items */}
        <ul className="sidebar-items p-0 w-100">
          {menuItems.map((item) => {
            const isActive =
            item.activePaths?.some((p) =>
              location.pathname.startsWith(p)
            );

            // Skip rendering 'Sites' if user is INDIVIDUAL
            if (
              item.name.toLowerCase() === "sites" &&
              accountType === "INDIVIDUAL" &&
              !isSuperUser &&
              !hasPurchasedPlan
            ) {
              return null;
            }

            return (
              <li
                key={item.name}
                // onClick={() => handleMenuClick(item.name, item.path)}
                className={`sidebar-item ${isActive ? "active" : ""}`}
              >
                <a
                  className="full-link d-flex align-items-center"
                  title={isCollapsed ? item.name : ""}
                  onClick={() => item.path && navigate(item.path)}
                >
                  <span className="icon">{item.icon}</span>
                  {!isCollapsed && (
                    <span className="link-text ms-2">{item.name}</span>
                  )}
                </a>
              </li>
            );
          })}

          {/* Admin Dropdown */}
          {(isSuperUser || accountType === "ORGANIZATION") && !isMobileView && (
            <li
              className={`dropdown sidebar-item position-relative ${
                location.pathname.startsWith("/users") ||
                location.pathname.startsWith("/sites") ||
                // location.pathname.startsWith("/templates") ||
                location.pathname.startsWith("/transaction-history") ||
                location.pathname.startsWith("/login-activity") ||
                location.pathname.startsWith("/master/")
                  ? "active"
                  : ""
              }`}
            >
              <a
                className="full-link d-flex align-items-center dropdown-toggle"
                role="button"
                id="dropdownMenuLink"
                onClick={(e) => {
                  e.preventDefault();
                  setAdminDropdownOpen(!isAdminDropdownOpen);
                }}
              >
                <span className="icon">
                  <Admin />
                </span>
                {!isCollapsed && <span className="link-text ms-2">Admin</span>}
              </a>

              {isAdminDropdownOpen && (
                <ul
                  className={`dropdown-menu ${
                    isCollapsed ? "collapsed-dropdown" : " show "
                  }`}
                  aria-labelledby="dropdownMenuLink"
                  style={{
                    position: isCollapsed ? "fixed" : "absolute",
                    top: isCollapsed ? "inherit" : "48px",
                    left: isCollapsed ? "60px" : "0%",
                    marginTop: isCollapsed ? "-150px" : "0%",
                    zIndex: 9,
                    minWidth: "188px",
                    boxShadow: "none",
                    display:
                      isCollapsed && window.innerWidth <= 768
                        ? "none"
                        : "block",
                  }}
                >
                  {/* ✅ Role Management (SuperUser + Organization) */}
                  {(isSuperUser || accountType === "ORGANIZATION") && (
                    <li>
                      <a
                        className={`dropdown-item ${
                          location.pathname.startsWith("/master/roles")
                            ? "active"
                            : ""
                        }`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate("/master/roles");
                        }}
                      >
                        Role Management
                      </a>
                    </li>
                  )}

                  {/* ✅ User Management (SuperUser + Organization) */}
                  {(isSuperUser || accountType === "ORGANIZATION") && (
                    <li>
                      <a
                        className={`dropdown-item ${
                          location.pathname.startsWith("/users") ? "active" : ""
                        }`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate("/users");
                        }}
                      >
                        User Management
                      </a>
                    </li>
                  )}

                  {/* ✅ Sites Management (SuperUser + Organization) */}
                  {(isSuperUser || hasPurchasedPlan) && (
                    <li>
                      <a
                        className={`dropdown-item ${
                          location.pathname.startsWith("/sites") ? "active" : ""
                        }`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate("/sites");
                        }}
                      >
                        Site Management
                      </a>
                    </li>
                  )}

                  {/* ✅ Template Management (SuperUser + Organization) */}
                  {/* {(accountType === "ORG_USER" ||
                    isSuperUser ||
                    hasPurchasedPlan) && (
                    <li>
                      <a
                        className={`dropdown-item ${
                          location.pathname.startsWith("/templates")
                            ? "active"
                            : ""
                        }`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate("/templates");
                        }}
                      >
                        Template Management
                      </a>
                    </li>
                  )} */}

                  {/* ✅ Billing Info (Organization + Ind Inspector) */}
                  {!isSuperUser && hasPurchasedPlan && (accountType === "ORGANIZATION") && (
                    <li>
                      <a
                        className={`dropdown-item ${
                          location.pathname.startsWith("/billing-info")
                            ? "active"
                            : ""
                        }`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate("/billing-info");
                        }}
                      >
                        Billing Info
                      </a>
                    </li>
                  )}

                  {/* ✅ Transaction Management (Organization + Inspector) */}
                  {hasPurchasedPlan && (
                    <li>
                      <a
                        className={`dropdown-item ${
                          location.pathname.startsWith("/transaction-history")
                            ? "active"
                            : ""
                        }`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate("/transaction-history");
                        }}
                      >
                        Purchase History
                      </a>
                    </li>
                  )}



                  {/* ✅ Only SuperUser can see below */}
                  {isSuperUser && (
                    <>
                      <li>
                        <a
                          className={`dropdown-item ${
                            location.pathname.startsWith(
                              "/master/subscription-plan"
                            )
                              ? "active"
                              : ""
                          }`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate("/master/subscription-plan");
                          }}
                        >
                          Plan Management
                        </a>
                      </li>
                      <li>
                        <a
                          className={`dropdown-item ${
                            location.pathname.startsWith(
                              "/master/inspection-type"
                            )
                              ? "active"
                              : ""
                          }`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate("/master/inspection-type");
                          }}
                        >
                          Inspection Type
                        </a>
                      </li>

                      <li>
                        <a
                          className={`dropdown-item ${
                            location.pathname.startsWith(
                              "/master/login-activity"
                            )
                              ? "active"
                              : ""
                          }`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate("/master/login-activity");
                          }}
                        >
                          Login Activity
                        </a>
                      </li>
                    </>
                  )}
                </ul>
              )}
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};
