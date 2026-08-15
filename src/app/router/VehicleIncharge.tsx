import { Navigate } from "react-router";
import Dashboard from "../pages/vehicle-incharge/dashboards/dashboard";
import VehicleIncharge from "../pages/vehicle-incharge/alloted-vehicle/vehicleincharge";
import VehicleVerify from "../pages/vehicle-incharge/vehicle-verify/vehicleverify";
import PurchaseRegister from "../pages/vehicle-incharge/purchase-inward/purchaseregister";
import PurchaseItem from "../pages/vehicle-incharge/purchase-inward/purchaseitem";

export const VehicleInchargeRoutes = [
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
    path: "alloted-vehicle",
    children: [
      {
        index: true,
        element: <Navigate to="vehicleincharge" replace />,
      },
      {
        path: "vehicleincharge",
        Component: VehicleIncharge,
      },
    ],
  },

  {
    path: "vehicle-verify",
    children: [
      {
        index: true,
        element: <Navigate to="vehicleverify" replace />,
      },
      {
        path: "vehicleverify",
        Component: VehicleVerify,
      },
    ],
  },

  {
    path: "purchase-inward",
    children: [
      {
        index: true,
        element: <Navigate to="purchaseregister" replace />,
      },
      {
        path: "purchaseregister",
        Component: PurchaseRegister,
      },
       {
        path: "purchaseitem/:id",
        Component: PurchaseItem,
      },
    ],
  },
];
