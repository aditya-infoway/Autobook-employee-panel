import { Navigate } from "react-router";
import Dashboard from "../pages/rto-register/dashboards/dashboard";
import RTORegistration from "../pages/rto-register/pending/rtoregistration";
import RTORegister from "../pages/rto-register/register/rtoregister";

export const RtoRegisterRoutes = [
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
        Component: Dashboard,
      },
    ],
  },

  {
    path: "pending",
    children: [
      {
        index: true,
        element: <Navigate to="rtoregistration" replace />,
      },
      {
        path: "rtoregistration",
        Component: RTORegistration,
      },
    ],
  },

   {
    path: "register",
    children: [
      {
        index: true,
        element: <Navigate to="rtoregister" replace />,
      },
      {
        path: "rtoregister",
        Component: RTORegister,
      },
    ],
  },
];
