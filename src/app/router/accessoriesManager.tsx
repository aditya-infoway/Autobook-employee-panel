import { Navigate } from "react-router";
import Dashboard from "../pages/accessories-manager/dashboards/dashboard";
import Account from "../pages/accessories-manager/user-master/account";
import CreateAccount from "../pages/accessories-manager/user-master/createaccount";
import AccessoriesItem from "../pages/accessories-manager/accessoriesmaster/accessoriesitem";
import PurchaseAccessories from "../pages/accessories-manager/accessoriesmaster/purchaseaccessories";
import AddPurchaseRegister from "../pages/accessories-manager/accessoriesmaster/addpurchasebill";
import AccessoriesPurchaseItem from "../pages/accessories-manager/accessoriesmaster/accessoriespurchaseitem";
import AccessoriesStockReport from "../pages/accountant/accessoriesmaster/accessoriesstockreport";
import StockReport from "../pages/accessories-manager/accessoriesmaster/stockreport";
import AccessoriesSales from "../pages/accessories-manager/sales-master/accessoriessales";
import AccessoriesAllot from "../pages/accessories-manager/allot/accessoriesallot";
import AccessoriesAllotDetail from "../pages/accessories-manager/allot/accessoriesallotdetail";

export const AccessoriesManagerRoutes = [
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
    path: "user-master",
    children: [
      {
        index: true,
        element: <Navigate to="/user-master/account" replace />,
      },
      {
        path: "account",
        Component: Account,
      },
      {
        path: "createaccount",
        Component: CreateAccount,
      },
    ],
  },

  {
    path: "accessoriesmaster",
    children: [
      {
        index: true,
        element: <Navigate to="/accessoriesmaster/accessoriesitem" replace />,
      },
      {
        path: "accessoriesitem",
        Component: AccessoriesItem,
      },
      {
        path: "purchaseaccessories",
        Component: PurchaseAccessories,
      },
        {
        path: "addpurchasebill",
        Component: AddPurchaseRegister,
      },
        {
        path: "accessoriespurchaseitem",
        Component: AccessoriesPurchaseItem,
      },
        {
        path: "accessoriesstockreport",
        Component: AccessoriesStockReport,
      },
        {
        path: "stockreport/:id",
        Component: StockReport,
      },
    ],
  },

    {
    path: "sales-master",
    children: [
      {
        index: true,
        element: <Navigate to="/sales-master/accessoriessales" replace />,
      },
      {
        path: "accessoriessales",
        Component: AccessoriesSales,
      },
    ],
  },

   {
    path: "allot",
    children: [
      {
        index: true,
        element: <Navigate to="/allot/accessoriesallot" replace />,
      },
      {
        path: "accessoriesallot",
        Component: AccessoriesAllot,
      },
        {
        path: "accessoriesallotdetail/:id",
        Component: AccessoriesAllotDetail,
      },
    ],
  },
];
