import { Navigate } from "react-router";

// Dashboard
import Dashboard from "@/app/pages/sale-manager/dashboards/dashboard";
import Account from "@/app/pages/sale-manager/user-master/account";
import CreateAccount from "@/app/pages/sale-manager/user-master/createaccount";
import CreateEmployee from "@/app/pages/sale-manager/user-master/createemployee";
import LeadBuilder from "../pages/sale-manager/lead-master/leadbuilder";
import CreateOrder from "../pages/sale-manager/lead-master/createorder";
import BookingRefund from "../pages/sale-manager/lead-master/bookingrefund";
import OldQuoteRecord from "../pages/sale-manager/lead-master/oldquoterecord";
import OldQuoteHistory from "../pages/sale-manager/lead-master/oldquotehistory";
import TestDrive from "../pages/sale-manager/lead-master/testdrive";
import TestDriveDetails from "../pages/sale-manager/lead-master/testdrivedetails";
import DynamicReport from "../pages/sale-manager/dreport/dynamicreport";
import TotalEnquiry from "../pages/sale-manager/dreport/totalenquiry";
import PrimaryReport from "../pages/sale-manager/preport/primaryreport";
import TodayFollowups from "../pages/sale-manager/followup/todayfollowups";
import Followup from "../pages/sale-manager/lead-master/follow-up";
import EnquirySource from "../pages/sale-manager/report/enquirysource";
import EnquiryStatus from "../pages/sale-manager/report/enquirystatus";
import BirthdayReport from "../pages/sale-manager/report/birthdayreport";
import Alloted from "../pages/sale-manager/dreport/alloted";
import Sold from "../pages/sale-manager/dreport/sold";
import RegiProcess from "../pages/sale-manager/dreport/regiprocess";
import Lost from "../pages/sale-manager/dreport/lost";
import Pending from "../pages/sale-manager/dreport/pending";
import FeedbackActivity from "../pages/sale-manager/analysis/feedbackactivity";
import BookingBalance from "../pages/sale-manager/booking/bookingbalance";
import PaymentHistory from "../pages/sale-manager/booking/paymenthistory";
import CreateEvent from "../pages/sale-manager/event/createevent";

export const SaleManagerRoutes = [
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
      {
        path: "createemployee",
        Component: CreateEmployee,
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
      {
        path: "createorder/:id",
        Component: CreateOrder,
      },
      {
        path: "bookingrefund",
        Component: BookingRefund,
      },
      {
        path: "oldquoterecord",
        Component: OldQuoteRecord,
      },
      {
        path: "oldquotehistory/:id",
        Component: OldQuoteHistory,
      },
      {
        path: "testdrive",
        Component: TestDrive,
      },
      {
        path: "testdrivedetails/:id",
        Component: TestDriveDetails,
      },
      {
        path: "follow-up/:id",
        Component: Followup,
      },
    ],
  },

  {
    path: "dreport",
    children: [
      {
        index: true,
        element: <Navigate to="/dreport/dynamicreport" replace />,
      },
      {
        path: "dynamicreport",
        Component: DynamicReport,
      },
      {
        path: "totalenquiry/:id",
        Component: TotalEnquiry,
      },
      {
        path: "alloted/:id",
        Component: Alloted,
      },
      {
        path: "sold/:id",
        Component: Sold,
      },
      {
        path: "regiprocess/:id",
        Component: RegiProcess,
      },
      {
        path: "lost/:id",
        Component: Lost,
      },
      {
        path: "pending/:id",
        Component: Pending,
      },
    ],
  },

  {
    path: "preport",
    children: [
      {
        index: true,
        element: <Navigate to="/preport/primaryreport" replace />,
      },
      {
        path: "primaryreport",
        Component: PrimaryReport,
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
        Component: TodayFollowups,
      },
    ],
  },

  {
    path: "report",
    children: [
      {
        index: true,
        element: <Navigate to="/report/enquirysource" replace />,
      },
      {
        path: "enquirysource",
        Component: EnquirySource,
      },
      {
        path: "enquirystatus",
        Component: EnquiryStatus,
      },
      {
        path: "birthdayreport",
        Component: BirthdayReport,
      },
    ],
  },

  {
    path: "analysis",
    children: [
      {
        index: true,
        element: <Navigate to="/analysis/feedbackactivity" replace />,
      },
      {
        path: "feedbackactivity",
        Component: FeedbackActivity,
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
    path: "event",
    children: [
      {
        index: true,
        element: <Navigate to="/event/createevent" replace />,
      },
      {
        path: "createevent",
        Component: CreateEvent,
      },
    ],
  },
];
