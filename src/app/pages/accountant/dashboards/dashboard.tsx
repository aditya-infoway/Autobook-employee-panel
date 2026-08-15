import React, { useState } from "react";
import {
  ShoppingCart,
  Package,
  Users,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  UserPlus,
  PlusCircle,
  List,
  Truck,
  FileText,
  Settings,
  BarChart3,
  CalendarDays,
  PhoneCall,
  AlertCircle,
  CheckSquare,
  Clock as ClockIcon,
  TrendingUp,
  Wrench,
  User as UserIcon,
  Users as UsersIcon2,
  Cog,
  ChartBarIcon,
  CalendarCheck,
  FileSpreadsheet,
  MapPin,
  Share2,
  ShieldAlert,
  MessageSquare,
  Calendar,
  HelpCircle,
  BookOpen,
  Repeat,
} from "lucide-react";

interface StatusItem {
  title: string;
  value: number;
  icon: React.ElementType;
  color: StatusColor;
}

const statusData: StatusItem[] = [
  { title: "Pending Docket", value: 12, icon: CalendarCheck, color: "blue" },
  {
    title: "Today Cash Collection",
    value: 187,
    icon: CheckCircle,
    color: "green",
  },
  { title: "Today Bank Collection", value: 23, icon: Clock, color: "yellow" },
  { title: "Today Sales Vehicle", value: 45, icon: XCircle, color: "red" },
];

// Replace the existing colorClasses with this type-safe version
const colorClasses: Record<
  string,
  {
    card: string;
    icon: string;
    value: string;
    bar: string;
    track: string;
  }
> = {
  blue: {
    card: "bg-blue-50 dark:bg-blue-950/30",
    icon: "bg-blue-600 text-white",
    value: "text-blue-600 dark:text-blue-400",
    bar: "bg-blue-600",
    track: "bg-blue-100 dark:bg-blue-900/50",
  },
  yellow: {
    card: "bg-amber-50 dark:bg-amber-950/30",
    icon: "bg-amber-500 text-white",
    value: "text-amber-500 dark:text-amber-400",
    bar: "bg-amber-500",
    track: "bg-amber-100 dark:bg-amber-900/50",
  },
  green: {
    card: "bg-green-50 dark:bg-green-950/30",
    icon: "bg-emerald-500 text-white",
    value: "text-emerald-500 dark:text-emerald-400",
    bar: "bg-emerald-500",
    track: "bg-green-100 dark:bg-green-900/50",
  },
  red: {
    card: "bg-red-50 dark:bg-red-950/30",
    icon: "bg-red-600 text-white",
    value: "text-red-600 dark:text-red-400",
    bar: "bg-red-600",
    track: "bg-red-100 dark:bg-red-900/50",
  },
};

// ============================================================
// DUMMY DATA
// ============================================================

const statData = [
  {
    title: "Total Purchase",
    value: "$500",
    icon: ShoppingCart,
    gradient: "from-info to-info-darker",
    text: "text-sky-100",
    iconBg: "bg-white/20",
  },
  {
    title: "Total Sales",
    value: "$1000",
    icon: DollarSign,
    gradient: "from-amber-400 to-orange-600",
    text: "text-amber-50",
    iconBg: "bg-white/20",
  },
  {
    title: "Total Present Stock",
    value: "1245",
    icon: Package,
    gradient: "from-pink-500 to-rose-500",
    text: "text-pink-100",
    iconBg: "bg-white/20",
  },
  {
    title: "Total Trasit",
    value: "482",
    icon: List,
    gradient: "from-violet-500 to-indigo-600", // matches the other three nicely
    text: "text-violet-100",
    iconBg: "bg-white/20",
  },
];

const quickActions = [
  { title: "Veh. Item", icon: Package },
  { title: "Acc. Item", icon: Package },
  { title: "Lead", icon: FileText },
  { title: "Veh. Purchase", icon: ShoppingCart },
  { title: "Acc. Purchase", icon: Truck },
  { title: "Account", icon: Users },
  { title: "Contra", icon: Repeat },
  { title: "JV", icon: FileSpreadsheet },
  { title: "Dynamic", icon: BarChart3 },
  { title: "Tracking", icon: MapPin },
  { title: "Source", icon: Share2 },
  { title: "Due Insurance", icon: ShieldAlert },
  { title: "Feedback", icon: MessageSquare },
  { title: "Follow Up", icon: Calendar },
  { title: "Enquiry Status", icon: HelpCircle },
  { title: "Ledger", icon: BookOpen },
];

// ============================================================
// STATUS COLOR HELPERS
// ============================================================

const statusColorMap = {
  yellow:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  red: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  orange:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  green: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  blue: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  purple:
    "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
} as const;

type StatusColor = keyof typeof statusColorMap;

// ============================================================
// DATA TABLE COMPONENT
// ============================================================

const DataTable = ({
  title,
  icon: Icon,
  columns,
  data,
  showTotal = false,
  totalAmount = "",
  showToday = false,
}: {
  title: string;
  icon: any;
  columns: string[];
  data: any[];
  showTotal?: boolean;
  totalAmount?: string;
  showToday?: boolean;
}) => (
  <div className="flex h-[294px] flex-col overflow-hidden rounded-lg border border-gray-200/80 bg-white shadow-xs dark:border-gray-700 dark:bg-gray-800">
    {/* Blue Header Matching the Image */}
    <div className="bg-primary-600 flex flex-shrink-0 items-center justify-between px-4 py-3 text-white">
      <div className="flex items-center gap-2.5">
        <div className="rounded bg-white/20 p-1.5 text-white">
          <Icon className="size-4 text-white" />
        </div>
        <span className="text-[15px] font-bold tracking-wide">{title}</span>
      </div>
      {showTotal ? (
        <span className="text-sm font-semibold">Total Amt : {totalAmount}</span>
      ) : showToday ? ( // Change this line
        <button className="flex items-center gap-1.5 rounded bg-white px-3 py-1 text-xs font-bold text-gray-700 shadow-sm hover:bg-gray-50">
          Today <span className="text-[9px]">▼</span>
        </button>
      ) : null}{" "}
      {/* Add this null case */}
    </div>

    {/* Table Area */}
    <div className="flex-1 overflow-y-auto">
      <table className="w-full text-sm">
        {/* Light Gray Table Header Row */}
        <thead className="sticky top-0 z-10 bg-gray-500/20 dark:bg-gray-700">
          <tr>
            {columns.map((col, idx) => (
              <th
                key={idx}
                className="px-3 py-3 text-center text-xs font-bold whitespace-nowrap text-gray-600 dark:text-gray-300"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
          {data.slice(0, 6).map((row, i) => (
            <tr
              key={i}
              className="transition-colors hover:bg-gray-50/80 dark:hover:bg-gray-700/30"
            >
              {Object.values(row).map((val: any, idx) => (
                <td
                  key={idx}
                  className="px-3 py-3.5 text-center text-xs whitespace-nowrap text-gray-600 dark:text-gray-400"
                >
                  {val}
                </td>
              ))}
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td
                colSpan={columns.length}
                className="p-6 text-center text-sm text-gray-400 dark:text-gray-500"
              >
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);
// ============================================================
// TOGGLE SWITCH COMPONENT
// ============================================================

const ToggleSwitch = ({
  active,
  onClick,
  label,
  color,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color: string;
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative h-6 w-12 flex-shrink-0 rounded-full transition-all ${
        active ? color : "bg-gray-300 dark:bg-gray-600"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
          active ? "left-6.5" : "left-0.5"
        }`}
      />
      <span className="sr-only">{label}</span>
    </button>
  );
};

// ============================================================
// SALES & PURCHASE CARD COMPONENT
// ============================================================

const DuePaymentTable: React.FC = () => {
  // Dummy data for due payments
  const duePaymentData = [
    {
      srNo: 1,
      purchaseDate: "2026-07-20",
      billNo: "PO-001",
      partyName: "Rajesh Traders",
      dueDate: "2026-08-10",
      groundTotal: "₹45,000",
    },
    {
      srNo: 2,
      purchaseDate: "2026-07-18",
      billNo: "PO-002",
      partyName: "Sharma Enterprises",
      dueDate: "2026-08-05",
      groundTotal: "₹32,500",
    },
    {
      srNo: 3,
      purchaseDate: "2026-07-15",
      billNo: "PO-003",
      partyName: "Singh Industries",
      dueDate: "2026-08-15",
      groundTotal: "₹28,000",
    },
    {
      srNo: 4,
      purchaseDate: "2026-07-12",
      billNo: "PO-004",
      partyName: "Patel & Sons",
      dueDate: "2026-08-02",
      groundTotal: "₹56,200",
    },
    {
      srNo: 5,
      purchaseDate: "2026-07-10",
      billNo: "PO-005",
      partyName: "Gupta Traders",
      dueDate: "2026-08-20",
      groundTotal: "₹18,750",
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
      <div className="bg-primary-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white/20 p-2">
              <ShoppingCart className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white">Due Payment</h3>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto p-4">
        <table className="w-full text-sm whitespace-nowrap">
          <thead className="border-b border-gray-200 dark:border-gray-700">
            <tr className="text-left text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
              <th className="px-3 py-2.5">Sr No.</th>
              <th className="px-3 py-2.5">Purchase Date</th>
              <th className="px-3 py-2.5">Purchase Bill No.</th>
              <th className="px-3 py-2.5">Party Name</th>
              <th className="px-3 py-2.5">Due Date</th>
              <th className="px-3 py-2.5 text-right">Ground Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
            {duePaymentData.map((item, index) => {
              const today = new Date();
              const dueDate = new Date(item.dueDate);
              const daysUntilDue = Math.ceil(
                (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
              );

              let statusColor = "text-gray-600 dark:text-gray-400";
              let statusBg = "bg-gray-100 dark:bg-gray-700";

              if (daysUntilDue < 0) {
                statusColor = "text-red-600 dark:text-red-400";
                statusBg = "bg-red-100 dark:bg-red-900/30";
              } else if (daysUntilDue <= 3) {
                statusColor = "text-orange-500 dark:text-orange-400";
                statusBg = "bg-orange-100 dark:bg-orange-900/30";
              }

              return (
                <tr
                  key={index}
                  className="transition-colors hover:bg-gray-50/80 dark:hover:bg-gray-700/30"
                >
                  <td className="px-3 py-3 text-center text-gray-600 dark:text-gray-400">
                    {item.srNo}
                  </td>
                  <td className="px-3 py-3 text-gray-600 dark:text-gray-400">
                    {item.purchaseDate}
                  </td>
                  <td className="px-3 py-3 font-medium text-gray-800 dark:text-gray-200">
                    {item.billNo}
                  </td>
                  <td className="px-3 py-3 font-medium text-gray-800 dark:text-gray-200">
                    {item.partyName}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBg} ${statusColor}`}
                    >
                      {item.dueDate}
                      {daysUntilDue >= 0 && daysUntilDue <= 7 && (
                        <span className="ml-1">({daysUntilDue}d)</span>
                      )}
                      {daysUntilDue < 0 && (
                        <span className="ml-1">(Overdue)</span>
                      )}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right font-semibold text-gray-900 dark:text-white">
                    {item.groundTotal}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const ShortcutCard: React.FC = () => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
      <div className="bg-primary-600 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-white/20 p-2">
            <Settings className="h-5 w-5 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-white">Shortcut</h3>
        </div>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <div
                key={index}
                className="group flex cursor-pointer flex-col items-center justify-center rounded-lg border border-gray-100 bg-white p-3 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700/50"
              >
                <div className="rounded-lg p-1.5 text-blue-600 transition-transform group-hover:scale-110 dark:text-blue-400">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-2 text-center text-[11px] leading-tight font-medium text-gray-700 dark:text-gray-300">
                  {action.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// BOOKING BALANCE TABLE COMPONENT
// ============================================================

const BookingBalanceTable: React.FC = () => {
  // Dummy data for booking balance
  const bookingBalanceData = [
    {
      srNo: 1,
      leadDate: "2026-07-20",
      leadId: "LEAD-001",
      customerName: "Rajesh Kumar",
      contact: "+91 98765 43210",
      model: "Mahindra 265 DI",
      variant: "4x4",
      colour: "Red",
      ageLead: "5 days",
      invoiceAmount: "₹12,50,000",
      receivedAmount: "₹10,00,000",
      pendingAmount: "₹2,50,000",
      chassisNo: "MH12AB1234",
    },
    {
      srNo: 2,
      leadDate: "2026-07-18",
      leadId: "LEAD-002",
      customerName: "Priya Sharma",
      contact: "+91 87654 32109",
      model: "Swaraj 744 FE",
      variant: "2WD",
      colour: "Blue",
      ageLead: "3 days",
      invoiceAmount: "₹8,75,000",
      receivedAmount: "₹7,00,000",
      pendingAmount: "₹1,75,000",
      chassisNo: "MH34CD5678",
    },
    {
      srNo: 3,
      leadDate: "2026-07-15",
      leadId: "LEAD-003",
      customerName: "Amit Singh",
      contact: "+91 76543 21098",
      model: "Eicher 380",
      variant: "4x2",
      colour: "White",
      ageLead: "7 days",
      invoiceAmount: "₹15,20,000",
      receivedAmount: "₹12,00,000",
      pendingAmount: "₹3,20,000",
      chassisNo: "MH56EF9012",
    },
    {
      srNo: 4,
      leadDate: "2026-07-12",
      leadId: "LEAD-004",
      customerName: "Sneha Reddy",
      contact: "+91 65432 10987",
      model: "John Deere 5050",
      variant: "4x4",
      colour: "Green",
      ageLead: "2 days",
      invoiceAmount: "₹18,50,000",
      receivedAmount: "₹15,00,000",
      pendingAmount: "₹3,50,000",
      chassisNo: "MH78GH3456",
    },
    {
      srNo: 5,
      leadDate: "2026-07-10",
      leadId: "LEAD-005",
      customerName: "Vikram Patel",
      contact: "+91 54321 09876",
      model: "New Holland 3630",
      variant: "2WD",
      colour: "Silver",
      ageLead: "8 days",
      invoiceAmount: "₹9,30,000",
      receivedAmount: "₹7,50,000",
      pendingAmount: "₹1,80,000",
      chassisNo: "MH90IJ7890",
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
      <div className="bg-primary-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white/20 p-2">
              <Users className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white">
              Booking Balance
            </h3>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto p-4">
        <table className="w-full text-sm whitespace-nowrap">
          <thead className="border-b border-gray-200 dark:border-gray-700">
            <tr className="text-left text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
              <th className="px-3 py-2.5">SR NO</th>
              <th className="px-3 py-2.5">Lead Date</th>
              <th className="px-3 py-2.5">Lead Id</th>
              <th className="px-3 py-2.5">Customer Name</th>
              <th className="px-3 py-2.5">Contact</th>
              <th className="px-3 py-2.5">Model</th>
              <th className="px-3 py-2.5">Variant</th>
              <th className="px-3 py-2.5">Colour</th>
              <th className="px-3 py-2.5">Age Lead</th>
              <th className="px-3 py-2.5 text-right">Invoice Amount</th>
              <th className="px-3 py-2.5 text-right">Received Amount</th>
              <th className="px-3 py-2.5 text-right">Pending Amount</th>
              <th className="px-3 py-2.5">Suggest Chassis No</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
            {bookingBalanceData.map((item, index) => {
              const pendingAmount = parseFloat(
                item.pendingAmount.replace(/[₹,]/g, ""),
              );
              const isHighPending = pendingAmount > 300000;

              return (
                <tr
                  key={index}
                  className="transition-colors hover:bg-gray-50/80 dark:hover:bg-gray-700/30"
                >
                  <td className="px-3 py-3 text-center text-gray-600 dark:text-gray-400">
                    {item.srNo}
                  </td>
                  <td className="px-3 py-3 text-gray-600 dark:text-gray-400">
                    {item.leadDate}
                  </td>
                  <td className="px-3 py-3 font-medium text-gray-800 dark:text-gray-200">
                    {item.leadId}
                  </td>
                  <td className="px-3 py-3 font-medium text-gray-800 dark:text-gray-200">
                    {item.customerName}
                  </td>
                  <td className="px-3 py-3 text-gray-600 dark:text-gray-400">
                    {item.contact}
                  </td>
                  <td className="px-3 py-3 text-gray-600 dark:text-gray-400">
                    {item.model}
                  </td>
                  <td className="px-3 py-3 text-gray-600 dark:text-gray-400">
                    {item.variant}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        item.colour === "Red"
                          ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                          : item.colour === "Blue"
                            ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                            : item.colour === "White"
                              ? "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                              : item.colour === "Green"
                                ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                                : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                      }`}
                    >
                      {item.colour}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        parseInt(item.ageLead) <= 3
                          ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                          : parseInt(item.ageLead) <= 7
                            ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400"
                            : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                      }`}
                    >
                      {item.ageLead}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right font-medium text-gray-800 dark:text-gray-200">
                    {item.invoiceAmount}
                  </td>
                  <td className="px-3 py-3 text-right font-medium text-green-600 dark:text-green-400">
                    {item.receivedAmount}
                  </td>
                  <td className="px-3 py-3 text-right font-semibold text-gray-900 dark:text-white">
                    <span
                      className={
                        isHighPending ? "text-red-600 dark:text-red-400" : ""
                      }
                    >
                      {item.pendingAmount}
                      {isHighPending && (
                        <span className="ml-1 text-xs text-red-500">⚠</span>
                      )}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                      {item.chassisNo}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================================
// MAIN DASHBOARD COMPONENT
// ============================================================

const Dashboard: React.FC = () => {
  const [modelToggle, setModelToggle] = useState<string>("hot");
  const [sourceToggle, setSourceToggle] = useState<string>("hot");

  const toggleOptions = [
    { id: "hot", label: "Hot", color: "bg-red-500" },
    { id: "warm", label: "Warm", color: "bg-orange-400" },
    { id: "cold", label: "Cold", color: "bg-blue-400" },
    { id: "booked", label: "Booked", color: "bg-purple-500" },
    { id: "alloted", label: "Alloted", color: "bg-indigo-500" },
    { id: "sold", label: "Sold", color: "bg-green-600" },
    { id: "regin", label: "Reg. Process", color: "bg-cyan-500" },
    { id: "lost", label: "Lost", color: "bg-gray-500" },
  ];

  const getValue = (row: any, toggle: string) => {
    switch (toggle) {
      case "hot":
        return row.hot;
      case "warm":
        return Math.floor(row.hot * 0.7);
      case "cold":
        return Math.floor(row.hot * 0.4);
      case "booked":
        return Math.floor(row.hot * 0.5);
      case "alloted":
        return Math.floor(row.hot * 0.6);
      case "sold":
        return Math.floor(row.hot * 0.3);
      case "regin":
        return Math.floor(row.hot * 0.2);
      case "lost":
        return Math.floor(row.hot * 0.1);
      default:
        return row.hot;
    }
  };

  const calculateTotal = (data: any[], toggle: string) => {
    const totalEnquiry = data.reduce((sum, row) => sum + row.enquiry, 0);
    const totalValue = data.reduce(
      (sum, row) => sum + getValue(row, toggle),
      0,
    );
    const totalPercentage = Math.round((totalValue / totalEnquiry) * 100);
    return { totalEnquiry, totalValue, totalPercentage };
  };

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 md:p-6 dark:bg-gray-900">
      {/* ===== HEADER ===== */}
      <div className="bg-primary-600 dark:from-primary-800 dark:to-primary-900 relative overflow-hidden rounded-2xl bg-gradient-to-r p-4 shadow-lg md:p-5">
        {/* Background decoration */}
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/5 blur-2xl"></div>

        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Left Content */}
          <div>
            <h1 className="text-2xl font-bold text-white md:text-3xl">
              Welcome, Accountant
            </h1>
          </div>

          {/* Financial Year Card */}
          <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-lg ring-1 ring-white/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl dark:bg-gray-900">
            <div className="bg-primary-100 dark:bg-primary-900/40 rounded-full p-2">
              <CalendarDays className="text-primary-600 dark:text-primary-400 h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-semibold whitespace-nowrap text-gray-900 dark:text-white">
                01 Apr 2026 – 31 Mar 2027
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== STATISTICS CARDS ===== */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {statData.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={index}
              className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${stat.gradient} p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className="flex items-start justify-between">
                <div className={`${stat.iconBg} rounded-lg p-3`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <div className="text-right">
                  <p className={`text-sm font-medium ${stat.text}`}>
                    {stat.title}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-white md:text-3xl">
                    {stat.value}
                  </p>
                </div>
              </div>

              {/* Decorative Shape */}
              <div className="absolute -top-4 -right-4 h-20 w-20 rounded-full bg-white/10 blur-sm"></div>
            </div>
          );
        })}
      </div>
      {/* ===== STATUS CARDS ===== */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {statusData.map((status, index) => {
          const Icon = status.icon;
          return (
            <div
              key={index}
              className="rounded-xl bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {status.value}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {status.title}
                  </p>
                </div>
                <div
                  className={`rounded-lg p-2 ${statusColorMap[status.color]}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ===== SALES & PURCHASE & SHORTCUT CARDS ===== */}
      <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
        <DuePaymentTable />
        <ShortcutCard />
      </div>

      <BookingBalanceTable />
    </div>
  );
};

export default Dashboard;
