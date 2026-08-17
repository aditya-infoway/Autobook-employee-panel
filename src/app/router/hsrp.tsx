import { Navigate } from "react-router";
import Dashboard from "../pages/hsrp/dashboards/dashboard";
import HSRPPending from "../pages/hsrp/pending/hsrppending";
import HSRPRegister from "../pages/hsrp/register/hsrpregister";



export const hsrpRoutes = [
  // Root "/" redirect
  {
    index: true,
    element: <Navigate to="dashboards/dashboard" replace />,
  },

  {
    path: "dashboards",
    children: [
      {
        index: true,
        element: <Navigate to="dashboard" replace />,
      },
      {
        path: "dashboard",
        Component:Dashboard,
      },
    ],
  },

   {
    path: "pending",
    children: [
      {
        index: true,
        element: <Navigate to="hsrppending" replace />,
      },
      {
        path: "hsrppending",
        Component:HSRPPending,
      },
    ],
  },


   {
    path: "register",
    children: [
      {
        index: true,
        element: <Navigate to="hsrpregister" replace />,
      },
      {
        path: "hsrpregister",
        Component:HSRPRegister,
      },
    ],
  },



 
];
