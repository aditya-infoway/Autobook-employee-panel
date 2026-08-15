import { Navigate } from "react-router";
import Dashboard from "../pages/cashier/dashboards/dashboard";
import LeadBuilder from "../pages/cashier/lead-master/leadbuilder";
import CashPayment from "../pages/cashier/cash-payment/cashpayment";
import CashReceipt from "../pages/cashier/cash-receipt/cashreceipt";
import BankPayment from "../pages/cashier/bank-payment/bankpayment";
import BankReceipt from "../pages/cashier/bank-receipt/bankreceipt";

export const CashierRoutes = [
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
    path: "lead-master",
    children: [
      {
        index: true,
        element: <Navigate to="/lead-master/leadbuilder" replace />,
      },
      {
        path: "leadbuilder",
        Component: LeadBuilder,
      },
    ],
  },

  {
    path: "cash-payment",
    children: [
      {
        index: true,
        element: <Navigate to="/cash-payment/cashpayment" replace />,
      },
      {
        path: "cashpayment",
        Component: CashPayment,
      },
    ],
  },

  {
    path: "cash-receipt",
    children: [
      {
        index: true,
        element: <Navigate to="/cash-receipt/cashreceipt" replace />,
      },
      {
        path: "cashreceipt",
        Component: CashReceipt,
      },
    ],
  },

  {
    path: "bank-payment",
    children: [
      {
        index: true,
        element: <Navigate to="/bank-payment/bankpayment" replace />,
      },
      {
        path: "bankpayment",
        Component: BankPayment,
      },
    ],
  },

  {
    path: "bank-receipt",
    children: [
      {
        index: true,
        element: <Navigate to="/bank-receipt/bankreceipt" replace />,
      },
      {
        path: "bankreceipt",
        Component: BankReceipt,
      },
    ],
  },
];
