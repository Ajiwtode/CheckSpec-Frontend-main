import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dashboardService } from "../services/dashboardApis";
import { showToast } from "@/utils/toastr/ToastNotification";
import '../../../assets/styles/analyticsPage.css'
import { loginUser } from "@/utils/localStorage";

export const AnalyticsPage = () => {
  const navigate = useNavigate();
  const loginUserDetail =loginUser()
  const [analytics, setAnalytics] = useState<any>({});

  const getAnalyticsDetail = async () => {
    try {
      const response = await dashboardService.getAnalytics(loginUserDetail?.id);

      if (response?.data?.analytics) {
        setAnalytics(response.data?.analytics);
      } else {
        showToast("error", "Failed to fetch analytics");
      }
    } catch (error: any) {
      showToast(
        "error",
        error?.response?.data?.message || "Failed to fetch analytics"
      );
    }
  };

  useEffect(() => {
    getAnalyticsDetail();
  }, []);

  const analyticsItems = [
    { title: "Inspections Started", count: analytics.inspections_started ?? 0,status:"NOT_COMPLETED" },
    { title: "Inspections Completed", count: analytics.inspections_completed ?? 0,status:"COMPLETED" },
    { title: "Defect Scans Run", count: analytics.defect_scans_run ?? 0,status:"defects" },
    { title: "Reports Generated", count: analytics.reports_generated ?? 0,status:"reports"},
    { title: "Actions Started", count: analytics.action_started ?? 0,status:"actions" },
    { title: "Actions Completed", count: analytics.actions_completed_completed ?? 0 ,status:"COMPLETED_ACTION"},
    
  ];

  const handleCardClick = (status: string) => {
  if (status === "NOT_COMPLETED" ) {
      navigate(`/inspections?status=IN-PROGRESS,SCHEDULED`);
  }
  else if(status === "COMPLETED"){
   navigate(`/inspections?status=${status}`);
  }
  else if(status === "defects"){
    navigate('/defect-wizards')
  }
  else if(status === "reports"){
    navigate('/reports')
  }
  else if(status === "actions"){
    navigate(`/actions?status=Pending,In-progress`);
  }
  else if(status === "COMPLETED_ACTION")
  {
    navigate(`/actions?status=Completed`);
  }
  else{
    navigate('/analytics')
  }
 

}
  return (
    <div className="analytics-container mt-1">
      {/* <h2 className="page-title">Inspection Analytics</h2> */}

      <div className="analytics-grid">
        {analyticsItems.map((item, index) => (
          <div className="analytics-card border-blk" key={index}
          onClick={() => handleCardClick(item.status)}
          style={{ cursor: 'pointer' }}>
            <h3>{item.title}</h3>
            <p className="count">{item.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
