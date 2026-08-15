import { Navigate } from "react-router";
import Dashboard from "../pages/accountant/dashboards/dashboard";
import Account from "../pages/accountant/user-master/account";
import CreateAccount from "../pages/accountant/user-master/createaccount";
import PurchaseRegister from "../pages/accountant/purchase-master/purchaseregister";
import AddPurchaseRegister from "../pages/accountant/purchase-master/addpurchaseregister";
import PurchaseItem from "../pages/accountant/purchase-master/purchaseitem";
import PurchaseOrder from "../pages/accountant/purchase-master/purchaseorder";
import PurchaseOrderList from "../pages/accountant/purchase-master/purchaseorderlist";
import Inventory from "../pages/accountant/goodscontrol/inventory";
import AllotedInventory from "../pages/accountant/goodscontrol/allotedinventory";
import SoldOutStock from "../pages/accountant/goodscontrol/soldoutstock";
import SalesRegister from "../pages/accountant/sales-master/salesregister";
import AccessoriesSales from "../pages/accountant/sales-master/accessoriessales";
import LeadBuilder from "../pages/accountant/lead-master/leadbuilder";
import BookingRefund from "../pages/accountant/lead-master/bookingrefund";
import AccessoriesStockReport from "../pages/accountant/accessoriesmaster/accessoriesstockreport";
import StockReport from "../pages/accountant/accessoriesmaster/stockreport";
import FullStock from "../pages/accountant/accessoriesmaster/fullstock";
import CashPayment from "../pages/accountant/accounting-master/cashpayment";
import CashReceipt from "../pages/accountant/accounting-master/cashreceipt";
import BankPayment from "../pages/accountant/accounting-master/bankpayment";
import BankReceipt from "../pages/accountant/accounting-master/bankreceipt";
import Contra from "../pages/accountant/accounting-master/contra";
import JournalEntries from "../pages/accountant/accounting-master/journalentries";
import CashBook from "../pages/accountant/cash-bankregister/cashbook";
import BankBook from "../pages/accountant/cash-bankregister/bankbook";
import BookingBalance from "../pages/accountant/booking/bookingbalance";
import PaymentHistory from "../pages/accountant/booking/paymenthistory";
import LedgerReport from "../pages/accountant/ledger/ledgerreport";
import LedgerDetail from "../pages/accountant/ledger/ledgerdetail";
import DuePaymentReport from "../pages/accountant/analysis/duepaymentreport";
import CustomerTracking from "../pages/accountant/analysis/customertracking";
import TrackingDetails from "../pages/accountant/analysis/trackingdetails";
import PaymentRegister from "../pages/accountant/analysis/paymentregister";

export const AccountantRoutes = [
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
    path: "purchase-master",
    children: [
      {
        index: true,
        element: <Navigate to="/purchase-master/account" replace />,
      },
      {
        path: "purchaseregister",
        Component: PurchaseRegister,
      },
      {
        path: "addpurchaseregister",
        Component: AddPurchaseRegister,
      },
      {
        path: "purchaseitem/:id",
        Component: PurchaseItem,
      },
      {
        path: "purchaseorder",
        Component: PurchaseOrder,
      },
      {
        path: "purchaseorderlist/:id",
        Component: PurchaseOrderList,
      },
    ],
  },

  {
    path: "goodscontrol",
    children: [
      {
        index: true,
        element: <Navigate to="/goodscontrol/inventory" replace />,
      },
      {
        path: "inventory",
        Component: Inventory,
      },
      {
        path: "allotedinventory",
        Component: AllotedInventory,
      },
      {
        path: "soldoutstock",
        Component: SoldOutStock,
      },
    ],
  },

  {
    path: "sales-master",
    children: [
      {
        index: true,
        element: <Navigate to="/sales-master/inventory" replace />,
      },
      {
        path: "accessoriessales",
        Component: AccessoriesSales,
      },
    ],
  },

  {
    path: "lead-master",
    children: [
      {
        index: true,
        element: <Navigate to="/lead-master/inventory" replace />,
      },
      {
        path: "leadbuilder",
        Component: LeadBuilder,
      },
      {
        path: "bookingrefund",
        Component: BookingRefund,
      },
    ],
  },

  {
    path: "accessoriesmaster",
    children: [
      {
        index: true,
        element: (
          <Navigate to="/accessoriesmaster/accessoriesstockreport" replace />
        ),
      },
      {
        path: "accessoriesstockreport",
        Component: AccessoriesStockReport,
      },
      {
        path: "stockreport/:id",
        Component: StockReport,
      },
      {
        path: "fullstock/:id",
        Component: FullStock,
      },
    ],
  },

  {
    path: "accounting-master",
    children: [
      {
        index: true,
        element: <Navigate to="/accounting-master/cashpayment" replace />,
      },
      {
        path: "cashpayment",
        Component: CashPayment,
      },
      {
        path: "cashreceipt",
        Component: CashReceipt,
      },
      {
        path: "bankpayment",
        Component: BankPayment,
      },
      {
        path: "bankreceipt",
        Component: BankReceipt,
      },
      {
        path: "contra",
        Component: Contra,
      },
      {
        path: "journalentries",
        Component: JournalEntries,
      },
    ],
  },

  {
    path: "cash-bankregister",
    children: [
      {
        index: true,
        element: <Navigate to="/cash-bankregister/cashbook" replace />,
      },
      {
        path: "cashbook",
        Component: CashBook,
      },
      {
        path: "bankbook",
        Component: BankBook,
      },
    ],
  },

  {
    path: "booking",
    children: [
      {
        index: true,
        element: <Navigate to="/booking/bookingbalance" replace />,
      },
      {
        path: "bookingbalance",
        Component: BookingBalance,
      },
      {
        path: "paymenthistory/:id",
        Component: PaymentHistory,
      },
    ],
  },

  {
    path: "ledger",
    children: [
      {
        index: true,
        element: <Navigate to="/ledger/ledgerreport" replace />,
      },
      {
        path: "ledgerreport",
        Component: LedgerReport,
      },
      {
        path: "ledgerdetail",
        Component: LedgerDetail,
      },
    ],
  },

  {
    path: "analysis",
    children: [
      {
        index: true,
        element: <Navigate to="/analysis/duepaymentreport" replace />,
      },
      {
        path: "duepaymentreport",
        Component: DuePaymentReport,
      },
      {
        path: "customertracking",
        Component: CustomerTracking,
      },
      {
        path: "trackingdetails/:id",
        Component: TrackingDetails,
      },
      {
        path: "paymentregister",
        Component: PaymentRegister,
      },
    ],
  },
];
