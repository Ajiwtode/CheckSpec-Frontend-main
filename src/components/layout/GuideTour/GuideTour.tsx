// import { useEffect, useState } from "react";
// import Joyride, { STATUS } from "react-joyride";
// import { useLocation } from "react-router-dom";

// export default function GuideTour() {
//   const location = useLocation();
//   const path = location.pathname;
//   const [run, setRun] = useState(false);

//   const stepsMap: Record<string, any[]> = {
//     "/dashboard": [
//       {
//         target: "#menu-defect_wizards",
//         content:
//           "Take a photo on site. CheckSpec instantly detects defect   s, checks compliance, and generates your report.",
//       },
//       {
//         target: "#menu-scan",
//         content:
//           "Quickly scan QR or barcodes to access site-specific data, inspection forms, or equipment details instantly.",
//       },
//       {
//         target: "#menu-inspections",
//         content:
//           "Conduct inspections, record observations, and ensure compliance with your organizational standards.",
//       },
//       {
//         target: "#menu-reports",
//         content:
//           "View, generate, and download detailed reports on inspections, actions, and overall site performance.",
//       },
//       {
//         target: "#menu-actions",
//         content:
//           "Track issues or tasks that need attention. Assign, update, and close actions efficiently here.",
//       },
//       {
//         target: "#menu-templates",
//         content:
//           "Right from your phone or tablet, you can create your own templates, view them, edit or update anytime, and delete the ones you don’t need anymore – all super simple and instant!",
//       },
//     ],
//     "/inspections": [
//       {
//         target: "#menu-inspection_search",
//         content: "Search any inspection in seconds! ",
//       },
//       {
//         target: "#menu-inspection_filters",
//         content:
//           "Filter the inspection list in one tap! Choose by date, status(Scheduled/Inprogress/Pending), Inspector, instantly see only the ones you want, nice and clean",
//       },
//       {
//         target: "#menu-start-inspection",
//         content:
//           "From here, just tap to start a new inspection! Hit 'Start Inspection', and you're ready to check everything in seconds.",
//       },
//       {
//         target: "#menu-download-inspection",
//         content: "Tap here to download the full inspection report instantly!",
//       },
//       {
//         target: "#menu-start-inspection-report",
//         content:
//           "From here, just tap to start a new inspection! Hit 'Start Inspection', and you're ready to check everything in seconds.",
//       },
//       {
//         target: "#menu-view-inspection",
//         content: "Tap here to open and view the full inspection form! ",
//       },
//       {
//         target: "#menu-edit-inspection",
//         content: "Tap here to open and edit the full inspection form! ",
//       },
//       {
//         target: "#menu-delete-inspection",
//         content: "Tap here to delete an inspection.",
//       },
//     ],
//     "/actions": [
//       {
//         target: "#menu-search-action",
//         content: "Search any Action in seconds!",
//       },
//       {
//         target: "#menu-view-action",
//         content: "Tap here to open and view the full actions form! ",
//       },
//       {
//         target: "#menu-edit-action",
//         content: "Tap here to open and edit the full action form!",
//       },
//       {
//         target: "#menu-delete-action",
//         content: "Tap here to delete an action.",
//       },
//     ],
//     "/reports": [
//       {
//         target: "#menu-search-report",
//         content: "Search any Report in seconds!",
//       },
//       {
//         target: "#menu-share-report",
//         content: "Quick share a Report ",
//       },
//     ],
//     "/defect-wizards": [
//       {
//         target: "#menu-search-defect",
//         content: "Search any Defects in seconds! ",
//       },
//       {
//         target: "#menu-add-defect",
//         content: "Just click and add the defect!",
//       },
//     ],
//     "/barcodes": [
//       {
//         target: "#menu-search-scan",
//         content: "actions search ",
//       },
//       {
//         target: "#menu-add-scan",
//         content: "add scan",
//       },
//     ],
//     "/users": [
//       {
//         target: "#menu-search-user",
//         content: "Search any user from Userlist in seconds! ",
//       },
//       {
//         target: "#menu-user_filter",
//         content: "Filter the user list in one tap! ",
//       },
//       {
//         target: "#menu-add-user",
//         content: "Add new user from here!.",
//       },
//       {
//         target: "#menu-view-user",
//         content: "Tap here to open and view the full user information!",
//       },
//       {
//         target: "#menu-edit-user",
//         content: "Tap here to open and edit the User form! ",
//       },
//       {
//         target: "#menu-delete-user",
//         content: "Tap here to delete User from user list! ",
//       },
//     ],
//     "/sites": [
//       {
//         target: "#menu-search-site",
//         content: "Search any construction site in seconds!  ",
//       },
//       {
//         target: "#menu-add-site",
//         content: "Add new construction site from here!.",
//       },
//       {
//         target: "#menu-view-site",
//         content: "Tap here to open and view the site information!",
//       },
//       {
//         target: "#menu-edit-site",
//         content: "Tap here to open and edit the site information!  ",
//       },
//       {
//         target: "#menu-delete-site",
//         content: "Tap here to delete site information!  ",
//       },
//     ],
//     "/templates": [
//       {
//         target: "#menu-search-templates",
//         content: "Search any templates in seconds! ",
//       },
//       {
//         target: "#menu-add-templates",
//         content: "Add new templates from here!. ",
//       },
//       {
//         target: "#menu-view-templates",
//         content: "Tap here to open and view the templates information!",
//       },
//       {
//         target: "#menu-edit-templates",
//         content: "Tap here to open and edit the templates information!",
//       },
//       {
//         target: "#menu-delete-templates",
//         content: "Tap here to delete the templates information!  ",
//       },
//     ],
//     "/transaction-history": [
//       {
//         target: "#menu-search-trans-history",
//         content: "Search any transaction  in seconds!  ",
//       },
//       {
//         target: "#menu-add-trans-history",
//         content: "Add new transaction from here!",
//       },
//     ],
//     "/master/roles": [
//       {
//         target: "#menu-search-role",
//         content: "Search any role of user in seconds!  ",
//       },
//       {
//         target: "#menu-add-role",
//         content: "Add new role from here!. ",
//       },
//       {
//         target: "#menu-view-role",
//         content: "Tap here to open and view the role information!",
//       },
//       {
//         target: "#menu-edit-role",
//         content: "Tap here to open and edit the role information! ",
//       },
//       {
//         target: "#menu-delete-role",
//         content: "Tap here to delete the site information! ",
//       },
//     ],
//     "/master/subscription-plan": [
//       {
//         target: "#menu-search-subscri-plan",
//         content: "Search any subscription-plan in seconds! ",
//       },
//       {
//         target: "#menu-add-subscri-plan",
//         content: "Add new subscription-plan from here! ",
//       },
//       {
//         target: "#menu-view-subscri-plan",
//         content: "Tap here to open and view the subscription-plan information!",
//       },
//       {
//         target: "#menu-edit-subscri-plan",
//         content:
//           "Tap here to open and edit the subscription-plan information! ",
//       },
//       {
//         target: "#menu-delete-subscri-plan",
//         content: "Tap here to delete the subscription-plan information!",
//       },
//     ],
//     "/master/inspection-type": [
//       {
//         target: "#menu-search-inspec-type",
//         content: "Search any type of Inspection in seconds!",
//       },
//       {
//         target: "#menu-add-inspec-type",
//         content: "Add new type of Inspection from here! ",
//       },
//       {
//         target: "#menu-view-inspec-type",
//         content: "Tap here to open and view the type of Inspection!",
//       },
//       {
//         target: "#menu-edit-inspec-type",
//         content: "Tap here to open and edit the type of Inspection!  ",
//       },
//       {
//         target: "#menu-delete-inspec-type",
//         content: "Tap here to delete the type of Inspection! ",
//       },
//     ],
//   };

//   const steps = stepsMap[path] || [];

//   useEffect(() => {
//     const completed = localStorage.getItem("guideCompleted") === "true";
//     if (!completed && steps.length > 0) {
//       setTimeout(() => setRun(true), 800); // small delay allows the UI to load
//     }
//   }, [path]);

//   const onFinish = (data: any) => {
//     if ([STATUS.FINISHED, STATUS.SKIPPED].includes(data.status)) {
//       // localStorage.setItem("guideCompleted", "true");
//       // setRun(false);
//     }
//   };

//   if (!steps.length) return null;

//   return (
// <Joyride
//   steps={steps}
//   run={run}
//   continuous
//   scrollToFirstStep
//   showSkipButton
//   callback={onFinish}
//   spotlightPadding={6}
// />
//   );
// }

import { useEffect, useState } from "react";
import Joyride, { STATUS } from "react-joyride";
import { useLocation } from "react-router-dom";

export default function GuideTour() {
  const location = useLocation();
  const path = location.pathname;
  const [run, setRun] = useState(false);

  const stepsMap: Record<string, any[]> = {
    "/dashboard": [
      {
        target: "#menu-defect_wizards",
        content:
          "Take a photo on site. CheckSpec instantly detects defect   s, checks compliance, and generates your report.",
      },
      {
        target: "#menu-scan",
        content:
          "Quickly scan QR or barcodes to access site-specific data, inspection forms, or equipment details instantly.",
      },
      {
        target: "#menu-inspections",
        content:
          "Conduct inspections, record observations, and ensure compliance with your organizational standards.",
      },
      {
        target: "#menu-reports",
        content:
          "View, generate, and download detailed reports on inspections, actions, and overall site performance.",
      },
      {
        target: "#menu-actions",
        content:
          "Track issues or tasks that need attention. Assign, update, and close actions efficiently here.",
      },
      {
        target: "#menu-templates",
        content:
          "Right from your phone or tablet, you can create your own templates, view them, edit or update anytime, and delete the ones you don’t need anymore – all super simple and instant!",
      },
    ],
    "/inspections": [
      {
        target: "#menu-inspection_search",
        content: "Search any inspection in seconds! ",
      },
      {
        target: "#menu-inspection_filters",
        content:
          "Filter the inspection list in one tap! Choose by date, status(Scheduled/Inprogress/Pending), Inspector, instantly see only the ones you want, nice and clean",
      },
      {
        target: "#menu-start-inspection",
        content:
          "From here, just tap to start a new inspection! Hit 'Start Inspection', and you're ready to check everything in seconds.",
      },
      {
        target: "#menu-download-inspection",
        content: "Tap here to download the full inspection report instantly!",
      },
      {
        target: "#menu-start-inspection-report",
        content:
          "From here, just tap to start a new inspection! Hit 'Start Inspection', and you're ready to check everything in seconds.",
      },
      {
        target: "#menu-view-inspection",
        content: "Tap here to open and view the full inspection form! ",
      },
      {
        target: "#menu-edit-inspection",
        content: "Tap here to open and edit the full inspection form! ",
      },
      {
        target: "#menu-delete-inspection",
        content: "Tap here to delete an inspection.",
      },
    ],
    "/actions": [
      {
        target: "#menu-search-action",
        content: "Search any Action in seconds!",
      },
      {
        target: "#menu-view-action",
        content: "Tap here to open and view the full actions form! ",
      },
      {
        target: "#menu-edit-action",
        content: "Tap here to open and edit the full action form!",
      },
      {
        target: "#menu-delete-action",
        content: "Tap here to delete an action.",
      },
    ],
    "/reports": [
      {
        target: "#menu-search-report",
        content: "Search any Report in seconds!",
      },
      {
        target: "#menu-share-report",
        content: "Quick share a Report ",
      },
    ],
    "/defect-wizards": [
      {
        target: "#menu-search-defect",
        content: "Search any Defects in seconds! ",
      },
      {
        target: "#menu-add-defect",
        content: "Just click and add the defect!",
      },
    ],
    "/barcodes": [
      {
        target: "#menu-search-scan",
        content: "actions search ",
      },
      {
        target: "#menu-add-scan",
        content: "add scan",
      },
    ],
    "/users": [
      {
        target: "#menu-search-user",
        content: "Search any user from Userlist in seconds! ",
      },
      {
        target: "#menu-user_filter",
        content: "Filter the user list in one tap! ",
      },
      {
        target: "#menu-add-user",
        content: "Add new user from here!.",
      },
      {
        target: "#menu-view-user",
        content: "Tap here to open and view the full user information!",
      },
      {
        target: "#menu-edit-user",
        content: "Tap here to open and edit the User form! ",
      },
      {
        target: "#menu-delete-user",
        content: "Tap here to delete User from user list! ",
      },
    ],
    "/sites": [
      {
        target: "#menu-search-site",
        content: "Search any construction site in seconds!  ",
      },
      {
        target: "#menu-add-site",
        content: "Add new construction site from here!.",
      },
      {
        target: "#menu-view-site",
        content: "Tap here to open and view the site information!",
      },
      {
        target: "#menu-edit-site",
        content: "Tap here to open and edit the site information!  ",
      },
      {
        target: "#menu-delete-site",
        content: "Tap here to delete site information!  ",
      },
    ],
    "/templates": [
      {
        target: "#menu-search-templates",
        content: "Search any templates in seconds! ",
      },
      {
        target: "#menu-add-templates",
        content: "Add new templates from here!. ",
      },
      {
        target: "#menu-view-templates",
        content: "Tap here to open and view the templates information!",
      },
      {
        target: "#menu-edit-templates",
        content: "Tap here to open and edit the templates information!",
      },
      {
        target: "#menu-delete-templates",
        content: "Tap here to delete the templates information!  ",
      },
    ],
    "/transaction-history": [
      {
        target: "#menu-search-trans-history",
        content: "Search any transaction  in seconds!  ",
      },
      {
        target: "#menu-add-trans-history",
        content: "Add new transaction from here!",
      },
    ],
    "/master/roles": [
      {
        target: "#menu-search-role",
        content: "Search any role of user in seconds!  ",
      },
      {
        target: "#menu-add-role",
        content: "Add new role from here!. ",
      },
      {
        target: "#menu-view-role",
        content: "Tap here to open and view the role information!",
      },
      {
        target: "#menu-edit-role",
        content: "Tap here to open and edit the role information! ",
      },
      {
        target: "#menu-delete-role",
        content: "Tap here to delete the site information! ",
      },
    ],
    "/master/subscription-plan": [
      {
        target: "#menu-search-subscri-plan",
        content: "Search any subscription-plan in seconds! ",
      },
      {
        target: "#menu-add-subscri-plan",
        content: "Add new subscription-plan from here! ",
      },
      {
        target: "#menu-view-subscri-plan",
        content: "Tap here to open and view the subscription-plan information!",
      },
      {
        target: "#menu-edit-subscri-plan",
        content:
          "Tap here to open and edit the subscription-plan information! ",
      },
      {
        target: "#menu-delete-subscri-plan",
        content: "Tap here to delete the subscription-plan information!",
      },
    ],
    "/master/inspection-type": [
      {
        target: "#menu-search-inspec-type",
        content: "Search any type of Inspection in seconds!",
      },
      {
        target: "#menu-add-inspec-type",
        content: "Add new type of Inspection from here! ",
      },
      {
        target: "#menu-view-inspec-type",
        content: "Tap here to open and view the type of Inspection!",
      },
      {
        target: "#menu-edit-inspec-type",
        content: "Tap here to open and edit the type of Inspection!  ",
      },
      {
        target: "#menu-delete-inspec-type",
        content: "Tap here to delete the type of Inspection! ",
      },
    ],
  };

  const steps = stepsMap[path] || [];

  useEffect(() => {
    if (steps.length > 0) {
      setTimeout(() => setRun(true), 800);
    }
  }, [path, steps.length]);

  const onFinish = (data: any) => {
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(data.status)) {
      // localStorage.setItem("guideCompleted", "true");
      // setRun(false);
    }
  };

  if (!steps.length) return null;

  return (
    <Joyride
      steps={steps ?? []}
      run={run && steps?.length > 0}
      continuous
      scrollToFirstStep
      showSkipButton
      spotlightPadding={6}
      callback={onFinish}
      locale={{
        back: "Back",
        close: "Close",
        last: "Finish",
        next: "Next",
        skip: "Skip",
      }}
      styles={{
        options: { zIndex: 10000 },
        buttonSkip: { marginRight: "auto" },
        buttonNext: { marginLeft: 20 },
      }}
      floaterProps={{
        styles: { floater: { filter: "none" } },
      }}
      tooltipComponent={({
        step,
        index = 0,
        primaryProps,
        skipProps,
        tooltipProps,
      }) => {
        const total = steps.length;
        const current = index + 1;

        return (
          <div
            {...tooltipProps}
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: 24,
              width: 360,
              minHeight: 180,
              maxHeight: 480,
              boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Main Content */}
            <div style={{ flex: 1 }}>
              {step.title && (
                <h3
                  style={{
                    margin: "0 0 12px 0",
                    fontSize: 18,
                    fontWeight: 600,
                  }}
                >
                  {step.title}
                </h3>
              )}
              <div
                style={{ fontSize: 15, lineHeight: 1.6, color: "#444" }}
                dangerouslySetInnerHTML={{ __html: step.content as string }}
              />
            </div>

            <div
              style={{
                marginTop: 32,
                paddingTop: 24,
                borderTop: "1px solid #83c714ff",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <button
                {...skipProps}
                style={{
                  background: "none",
                  border: "none",
                  color: "#888",
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                Skip
              </button>

              <div style={{ display: "flex", gap: 8 }}>
                {Array.from({ length: total }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      backgroundColor: i === index ? "#000" : "#ddd",
                      transition: "background-color 0.3s",
                    }}
                  />
                ))}
              </div>

              <button
                {...primaryProps}
                style={{
                  background: "#000",
                  color: "#fff",
                  border: "none",
                  padding: "10px 26px",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {current === total ? "Finish" : "Next"}
              </button>
            </div>
          </div>
        );
      }}
    />
  );
}
