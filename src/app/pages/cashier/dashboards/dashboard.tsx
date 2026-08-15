import React, { useState } from "react";
import {
 
  CalendarDays,
  Clock as ClockIcon,
  TrendingUp,
  Wrench,
  User as UserIcon,
  Users as UsersIcon2,
  CheckCircle2,
    Send,
  Clock3,
  BadgeCheck,
  Banknote, 
  Landmark,
  FileText,
} from "lucide-react";

interface StatusItem {
  title: string;
  value: number;
  icon: React.ElementType;
  color: StatusColor;
}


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
// TRANSACTION DATA
// ============================================================

const transactionData: any[] = [];


// ============================================================
// TRANSACTION TABLE COMPONENT
// ============================================================

const TransactionTable: React.FC<{
  title: string;
  icon: React.ElementType;
  data: typeof transactionData;
  onView?: (row: any) => void;
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
  showToday?: boolean;
  onTodayClick?: () => void;
}> = ({ 
  title, 
  icon: Icon, 
  data, 
  onView, 
  onEdit, 
  onDelete,
  showToday = false,
  onTodayClick,
}) => {
  const columns = ['Date', 'Voucher No.', 'Type', 'Account Name', 'Mode', 'Amount', 'Narration', 'Action'];

  return (
    <div className="flex h-[350px] flex-col overflow-hidden rounded-lg border border-gray-200/80 bg-white shadow-xs dark:border-gray-700 dark:bg-gray-800">
      {/* Header */}
      <div className="bg-primary-600 flex flex-shrink-0 items-center justify-between px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <div className="rounded bg-white/20 p-1.5 text-white">
            <Icon className="size-4 text-white" />
          </div>
          <span className="text-[15px] font-bold tracking-wide">{title}</span>
        </div>
      
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-sm">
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
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
            {data.slice(0, 6).map((row:any, index:any) => (
              <tr
                key={index}
                className="transition-colors hover:bg-gray-50/80 dark:hover:bg-gray-700/30"
              >
                <td className="px-3 py-3.5 text-center text-xs whitespace-nowrap text-gray-600 dark:text-gray-400">
                  {row.date}
                </td>
                <td className="px-3 py-3.5 text-center text-xs whitespace-nowrap text-gray-600 dark:text-gray-400">
                  {row.voucherNo}
                </td>
                <td className="px-3 py-3.5 text-center text-xs whitespace-nowrap">
                  <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium
                    ${row.type === 'Receipt' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                      : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}
                  >
                    {row.type}
                  </span>
                </td>
                <td className="px-3 py-3.5 text-center text-xs whitespace-nowrap text-gray-600 dark:text-gray-400">
                  {row.accountName}
                </td>
                <td className="px-3 py-3.5 text-center text-xs whitespace-nowrap">
                  <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium
                    ${row.mode === 'Cash' 
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                      : row.mode === 'Bank Transfer'
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                      : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                    }`}
                  >
                    {row.mode}
                  </span>
                </td>
                <td className="px-3 py-3.5 text-center text-xs whitespace-nowrap font-medium text-gray-800 dark:text-gray-200">
                  {row.amount}
                </td>
                <td className="px-3 py-3.5 text-center text-xs whitespace-nowrap text-gray-500 dark:text-gray-400 max-w-[150px] truncate">
                  {row.narration}
                </td>
                <td className="px-3 py-3.5 text-center whitespace-nowrap">
                
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="p-6 text-center text-sm text-gray-400 dark:text-gray-500">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};


// ============================================================
// STATISTICS DATA
// ============================================================

const statData = [
  {
    title: "Today Cash Collection",
    value: "0.00",
    icon: Banknote,
    gradient: "from-orange-500 to-orange-700",
    text: "text-orange-100",
    iconBg: "bg-white/20",
  },
  {
    title: "Today Bank Collection",
    value: "0.00",
    icon: Landmark,
    gradient: "from-green-500 to-green-700",
    text: "text-green-100",
    iconBg: "bg-white/20",
  },
];

// Model Enquiry Data
const modelEnquiryData = [
  { name: "Mahindra 265 DI", enquiry: 45, hot: 18 },
  { name: "Swaraj 744 FE", enquiry: 38, hot: 12 },
  { name: "Eicher 380", enquiry: 52, hot: 20 },
  { name: "John Deere 5050", enquiry: 28, hot: 10 },
  { name: "New Holland 3630", enquiry: 33, hot: 15 },
];

// Source Enquiry Data
const sourceEnquiryData = [
  { name: "Website", enquiry: 120, hot: 45 },
  { name: "Showroom", enquiry: 85, hot: 30 },
  { name: "Phone Call", enquiry: 65, hot: 22 },
  { name: "WhatsApp", enquiry: 55, hot: 18 },
  { name: "Social Media", enquiry: 45, hot: 15 },
];

// Follow Ups Reminder Data
const followUpReminderData = [
  {
    leadId: "LEAD-001",
    name: "Rajesh Kumar",
    model: "Mahindra 265 DI",
    callTime: "10:30 AM",
    enquiryStatus: "Hot",
    status: "Pending",
  },
  {
    leadId: "LEAD-002",
    name: "Priya Sharma",
    model: "Swaraj 744 FE",
    callTime: "11:45 AM",
    enquiryStatus: "Warm",
    status: "In Progress",
  },
  {
    leadId: "LEAD-003",
    name: "Amit Singh",
    model: "Eicher 380",
    callTime: "02:15 PM",
    enquiryStatus: "Cold",
    status: "Completed",
  },
  {
    leadId: "LEAD-004",
    name: "Sneha Reddy",
    model: "John Deere 5050",
    callTime: "04:00 PM",
    enquiryStatus: "Hot",
    status: "Pending",
  },
];

// ============================================================
// KPI DATA (Replace statusData with this)
// ============================================================

const kpiData = [
  { title: "Total Send Request", value: 76, icon: Send, color: "cyan" },
  { title: "Pending Request", value: 114, icon: Clock3, color: "emerald" },
  { title: "Approved Request", value: 224, icon: BadgeCheck, color: "orange" },
  { title: "Success", value: 42, icon: CheckCircle2, color: "purple" },
];

// ============================================================
// KPI COLOR CLASSES (Add this after kpiData)
// ============================================================

const kpiColorClasses: Record<
  string,
  {
    bg: string;
    icon: string;
    text: string;
  }
> = {
  cyan: {
    bg: "bg-[#E6F8F9] dark:bg-cyan-900/30",
    icon: "text-[#00B4D8] dark:text-cyan-400",
    text: "text-gray-800 dark:text-white",
  },
  emerald: {
    bg: "bg-[#EBF9F1] dark:bg-emerald-900/30",
    icon: "text-[#2EC4B6] dark:text-emerald-400",
    text: "text-gray-800 dark:text-white",
  },
  orange: {
    bg: "bg-[#FFF4EC] dark:bg-orange-900/30",
    icon: "text-[#FF9F1C] dark:text-orange-400",
    text: "text-gray-800 dark:text-white",
  },
  purple: {
    bg: "bg-[#F3E8FF] dark:bg-purple-900/30",
    icon: "text-[#7B2CBF] dark:text-purple-400",
    text: "text-gray-800 dark:text-white",
  },
};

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
// TODAY BOOKING BALANCE DATA
// ============================================================

const todayBookingData = [
  {
    qNo: "BK-001",
    customerName: "Rajesh Kumar",
    mobileNo: "+91 98765 43210",
    model: "Mahindra 265 DI",
    variant: "4x4 Deluxe",
    colour: "Red",
    bookingAmount: "₹25,000",
    createdBy: "Amit Sharma",
    createdType: "Sales Executive",
  },
  {
    qNo: "BK-002",
    customerName: "Priya Sharma",
    mobileNo: "+91 87654 32109",
    model: "Swaraj 744 FE",
    variant: "Standard",
    colour: "Blue",
    bookingAmount: "₹18,500",
    createdBy: "Sneha Patel",
    createdType: "Team Leader",
  },
  {
    qNo: "BK-003",
    customerName: "Amit Singh",
    mobileNo: "+91 76543 21098",
    model: "Eicher 380",
    variant: "4x2 Base",
    colour: "White",
    bookingAmount: "₹32,000",
    createdBy: "Vikram Reddy",
    createdType: "Sales Executive",
  },
  {
    qNo: "BK-004",
    customerName: "Sneha Reddy",
    mobileNo: "+91 98765 01234",
    model: "John Deere 5050",
    variant: "4x4 Premium",
    colour: "Green",
    bookingAmount: "₹41,200",
    createdBy: "Rahul Verma",
    createdType: "Sales Manager",
  },
  {
    qNo: "BK-005",
    customerName: "Vikram Singh",
    mobileNo: "+91 87654 09876",
    model: "New Holland 3630",
    variant: "Deluxe",
    colour: "Yellow",
    bookingAmount: "₹28,750",
    createdBy: "Priya Singh",
    createdType: "Sales Executive",
  },
];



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

  const getPercentage = (row: any, toggle: string) => {
    const value = getValue(row, toggle);
    return Math.round((value / row.enquiry) * 100);
  };

  const getToggleLabel = (id: string) => {
    return toggleOptions.find((t) => t.id === id)?.label || "Hot";
  };

  const getToggleActiveColor = (id: string) => {
    const colors: Record<string, string> = {
      hot: "bg-red-500",
      warm: "bg-orange-400",
      cold: "bg-blue-400",
      booked: "bg-purple-500",
      alloted: "bg-indigo-500",
      sold: "bg-green-600",
      regin: "bg-cyan-500",
      lost: "bg-gray-500",
    };
    return colors[id] || "bg-gray-500";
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
              Welcome, Cashier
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-2">
        {statData.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={index}
              className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${stat.gradient} p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className="flex items-start justify-start">
                <div className={`${stat.iconBg} rounded-lg p-3`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <div className="text-left pl-5">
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

      
      {/* ===== KPI CARDS ===== */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const colors = kpiColorClasses[kpi.color];

          return (
            <div
              key={index}
              className="dark:border-dark-500 dark:bg-dark-700 flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4 shadow-2xs"
            >
              <div>
                <span className="text-2xl font-bold text-gray-800 dark:text-white">
                  {kpi.value}
                </span>
                <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
                  {kpi.title}
                </p>
              </div>
              <div className={`rounded-xl p-3 ${colors.bg}`}>
                <Icon className={`h-5 w-5 ${colors.icon}`} />
              </div>
            </div>
          );
        })}
      </div>
      {/* ===== TRANSACTION TABLE ===== */}
<div className="mt-6">
  <TransactionTable
    title="Recent Transactions"
    icon={FileText}
    data={transactionData}
    showToday={true}

   
  />
</div>
    </div>
  );
};

export default Dashboard;
