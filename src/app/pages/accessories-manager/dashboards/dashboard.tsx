import React, { useState } from "react";
import {
  ShoppingCart,
  Package,
  Users,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  List,
  CalendarDays,
  Clock as ClockIcon,
  TrendingUp,
  Wrench,
  User as UserIcon,
  Users as UsersIcon2,
  Cog,
  ChartBarIcon,
  CalendarCheck,
  Flame,
  Snowflake,
  CheckCircle2,
  BarChart3,
} from "lucide-react";

interface StatusItem {
  title: string;
  value: number;
  icon: React.ElementType;
  color: StatusColor;
}

const statusData: StatusItem[] = [
  { title: "Booked", value: 12, icon: CalendarCheck, color: "blue" },
  { title: "Completed", value: 187, icon: CheckCircle, color: "green" },
  { title: "Pending", value: 23, icon: Clock, color: "yellow" },
  { title: "Rejected", value: 45, icon: XCircle, color: "red" },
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
// STATISTICS DATA
// ============================================================

const statData = [
  {
    title: "Total Purchase",
    value: "24,145,789",
    change: "+22%",
    icon: ShoppingCart,
    gradient: "from-orange-500 to-orange-700",
    text: "text-orange-100",
    iconBg: "bg-white/20",
  },
  {
    title: "Total Sales",
    value: "48,988,078",
    change: "+22%",
    icon: DollarSign,
    gradient: "from-green-500 to-green-700",
    text: "text-green-100",
    iconBg: "bg-white/20",
  },
  {
    title: "Total Present",
    value: "145",
    change: "-22%",
    icon: BarChart3,
    gradient: "from-red-500 to-red-700",
    text: "text-red-100",
    iconBg: "bg-white/20",
  },
  {
    title: "Total Trasit",
    value: "747",
    change: "+22%",
    icon: TrendingUp,
    gradient: "from-indigo-500 to-indigo-700",
    text: "text-indigo-100",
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
  { title: "All", value: 76, icon: Flame, color: "cyan" },
  { title: "Completed", value: 114, icon: TrendingUp, color: "emerald" },
  { title: "Pending", value: 224, icon: Snowflake, color: "orange" },
  { title: "Rejected", value: 42, icon: CheckCircle2, color: "purple" },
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
// TODAY BOOKING BALANCE TABLE COMPONENT
// ============================================================

const TodayBookingBalance: React.FC = () => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200/80 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-800">
      {/* Full-width Blue Banner Header */}
      <div className="bg-primary-600 px-6 py-3.5">
        <h3 className="text-base font-bold text-white">
          Today Booking Balance
        </h3>
      </div>

      {/* Table Area */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          {/* Light Gray Header Row */}
          <thead className="bg-gray-500/20 text-gray-800 dark:bg-gray-700/60 dark:text-gray-200">
            <tr className="whitespace-nowrap">
              <th className="px-4 py-3 font-semibold">Q. No</th>
              <th className="px-4 py-3 font-semibold">Customer Name</th>
              <th className="px-4 py-3 font-semibold">Mobile No</th>
              <th className="px-4 py-3 font-semibold">Model</th>
              <th className="px-4 py-3 font-semibold">Variant</th>
              <th className="px-4 py-3 font-semibold">Colour</th>
              <th className="px-4 py-3 font-semibold">Booking Amount</th>
              <th className="px-4 py-3 font-semibold">Created By</th>
              <th className="px-4 py-3 font-semibold">Created Type</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
            {todayBookingData.map((item, index) => {
              const createdTypeColors = {
                "Sales Executive":
                  "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
                "Team Leader":
                  "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
                "Sales Manager":
                  "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
              };

              return (
                <tr
                  key={index}
                  className="whitespace-nowrap transition-colors hover:bg-gray-50/60 dark:hover:bg-gray-700/30"
                >
                  <td className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">
                    {item.qNo}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-800 uppercase dark:text-gray-200">
                    {item.customerName}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                    {item.mobileNo}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                    {item.model}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                    {item.variant}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="inline-block h-3 w-3 rounded-full border border-gray-300 dark:border-gray-600"
                        style={{ backgroundColor: item.colour.toLowerCase() }}
                      />
                      <span className="text-gray-600 dark:text-gray-400">
                        {item.colour}
                      </span>
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-emerald-600 dark:text-emerald-400">
                    {item.bookingAmount}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                    {item.createdBy}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        createdTypeColors[
                          item.createdType as keyof typeof createdTypeColors
                        ] ||
                        "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                      }`}
                    >
                      {item.createdType}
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

  const modelTotal = calculateTotal(modelEnquiryData, modelToggle);
  const sourceTotal = calculateTotal(sourceEnquiryData, sourceToggle);

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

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
              Welcome, Accessories Manager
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
              <div className="flex items-start justify-start">
                <div className={`${stat.iconBg} rounded-lg p-3`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <div className="text-left pl-4">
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
      {/* <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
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
      </div> */}
    </div>
  );
};

export default Dashboard;
