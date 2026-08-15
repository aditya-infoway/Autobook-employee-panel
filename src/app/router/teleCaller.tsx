import { Navigate } from "react-router";

// Dashboard
import Dashboard from "@/app/pages/tele-caller/dashboards/dashboard";
import LeadBuilder from "../pages/tele-caller/lead-master/leadbuilder";
import TodayFollowUps from "../pages/tele-caller/followup/todayfollowups";
import FollowupHistory from "../pages/tele-caller/followup/followuphistory";
import Followup from "../pages/tele-caller/followup/followup";




export const teleCallerRoutes = [
  // Root "/" redirect
  {
    index: true,
    element: <Navigate to="dashboards/dashboard" replace />,
  },

  // Dashboard
  {
    path: "dashboards",
    children: [
      {
        index: true,
        element: <Navigate to="dashboard" replace />,
      },
      {
        path: "dashboard",
        Component: Dashboard,
      },
    ],
  },

  {
    path: "lead-master",
    children: [
      {
        index: true,
        element: <Navigate to="/lead-master/enquiry" replace />,
      },
      {
        path: "leadbuilder",
        Component: LeadBuilder,
      },
    ],
  },

    {
       path: "followup",
       children: [
         {
           index: true,
           element: <Navigate to="/followup/todayfollowups" replace />,
         },
         {
           path: "todayfollowups",
           Component: TodayFollowUps,
         },
          {
           path: "followuphistory/:id",
           Component: FollowupHistory,
         },
          {
           path: "followup/:id",
           Component: Followup,
         },
       ],
     },

];
