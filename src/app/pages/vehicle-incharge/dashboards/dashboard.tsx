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
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

interface StatusItem {
  title: string;
  value: number;
  icon: React.ElementType;
  color: StatusColor;
}

const statusData: StatusItem[] = [
  { title: "All", value: 12, icon: CalendarCheck, color: "blue" },
  { title: "Completed", value: 187, icon: CheckCircle, color: "green" },
  { title: "Pending", value: 23, icon: Clock, color: "yellow" },
  { title: "Rejected", value: 45, icon: XCircle, color: "red" },
];


// Replace the existing colorClasses with this type-safe version
const colorClasses: Record<string, {
  card: string;
  icon: string;
  value: string;
  bar: string;
  track: string;
}> = {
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
    title: "Total Modal",
    value: "1245",
    icon: Package,
    gradient: "from-pink-500 to-rose-500",
    text: "text-pink-100",
    iconBg: "bg-white/20",
  },
  {
    title: "Create  Lead",
    value: "482",
    icon: List,
    gradient: "from-violet-500 to-indigo-600", // matches the other three nicely
    text: "text-violet-100",
    iconBg: "bg-white/20",
  },
];

// Follow-up data
const followUpData = [
  {
    title: "Today Follow-Ups",
    value: "0",
    subtitle: "+5 from Yesterday",
    icon: PhoneCall,
    color: "blue",
  },
  {
    title: "Pending",
    value: "0",
    subtitle: "100% of Total",
    icon: ClockIcon,
    color: "yellow",
  },
  {
    title: "Attend",
    value: "0",
    subtitle: "0% Completed",
    icon: CheckSquare,
    color: "green",
  },
  {
    title: "Delay",
    value: "0",
    subtitle: "Needs Attention",
    icon: AlertCircle,
    color: "red",
  },
];

// Mock data reflecting hourly slots as shown in your dashboard image
const salesPurchaseData = [
  { time: "2 am", purchases: 15000, sales: 10000 },
  { time: "4 am", purchases: 20000, sales: 10000 },
  { time: "6 am", purchases: 12000, sales: 8000 },
  { time: "8 am", purchases: 22000, sales: 10000 },
  { time: "10 am", purchases: 25000, sales: 15000 },
  { time: "12 pm", purchases: 20000, sales: 12000 },
  { time: "14 pm", purchases: 12000, sales: 10000 },
  { time: "16 pm", purchases: 20000, sales: 10000 },
  { time: "18 pm", purchases: 40000, sales: 15000 },
  { time: "20 pm", purchases: 10000, sales: 8000 },
  { time: "22 pm", purchases: 30000, sales: 18000 },
  { time: "24 pm", purchases: 20000, sales: 10000 },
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

const categoryData = [
  { name: "Electronics", value: 35, percentage: 35 },
  { name: "Agriculture", value: 25, percentage: 25 },
  { name: "Spare Parts", value: 20, percentage: 20 },
  { name: "Implements", value: 10, percentage: 10 },
  { name: "Seeds", value: 5, percentage: 5 },
  { name: "Fertilizers", value: 5, percentage: 5 },
];

const COLORS = [
  "#3b82f6", // primary-500 - Blue
  "#60a5fa", // primary-400 - Light Blue
  "#93c5fd", // primary-300 - Lighter Blue
  "#2563eb", // primary-600 - Dark Blue
  "#1d4ed8", // primary-700 - Darker Blue
  "#818cf8", // indigo-400 - Purple Blue
];

// Service Info data
const serviceData = [
  {
    customer: "Rajesh Kumar",
    number: "+91 98765 43210",
    service: "Engine Repair",
    type: "Major",
    status: "Completed",
  },
  {
    customer: "Priya Sharma",
    number: "+91 87654 32109",
    service: "Oil Change",
    type: "Regular",
    status: "In Progress",
  },
  {
    customer: "Amit Singh",
    number: "+91 76543 21098",
    service: "Brake Replacement",
    type: "Urgent",
    status: "Pending",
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

// Sales Workshop Spare Team Leader Sales Executive Data
const salesData = [
  {
    name: "Rajesh Kumar",
    refNo: "QT-001",
    amount: "₹45,000",
    type: "Mahindra 265 DI",
  },
  {
    name: "Priya Singh",
    refNo: "QT-002",
    amount: "₹32,000",
    type: "Swaraj 744 FE",
  },
  {
    name: "Amit Patel",
    refNo: "QT-003",
    amount: "₹58,000",
    type: "Eicher 380",
  },
];

const workshopData = [
  {
    name: "Rajesh Kumar",
    refNo: "INV-001",
    amount: "₹5,000",
    type: "Engine Repair",
  },
  {
    name: "Priya Singh",
    refNo: "INV-002",
    amount: "₹3,200",
    type: "Oil Change",
  },
  {
    name: "Amit Patel",
    refNo: "INV-003",
    amount: "₹7,800",
    type: "Brake Service",
  },
];

const spareData = [
  {
    name: "Rajesh Kumar",
    refNo: "SPR-001",
    amount: "₹2,500",
    type: "Engine Oil",
  },
  {
    name: "Priya Singh",
    refNo: "SPR-002",
    amount: "₹1,800",
    type: "Air Filter",
  },
  {
    name: "Amit Patel",
    refNo: "SPR-003",
    amount: "₹3,200",
    type: "Brake Pads",
  },
];

const teamLeaderData = [
  {
    leadNo: "Lead-001",
    customer: "Customer A",
    employee: "Employee X",
    model: "Mahindra 265 DI",
  },
  {
    leadNo: "Lead-002",
    customer: "Customer B",
    employee: "Employee Y",
    model: "Swaraj 744 FE",
  },
  {
    leadNo: "Lead-003",
    customer: "Customer C",
    employee: "Employee Z",
    model: "Eicher 380",
  },
];

const salesExecutiveData = [
  {
    leadNo: "Lead-001",
    customer: "Customer A",
    employee: "Employee X",
    model: "Mahindra 265 DI",
  },
  {
    leadNo: "Lead-002",
    customer: "Customer B",
    employee: "Employee Y",
    model: "Swaraj 744 FE",
  },
  {
    leadNo: "Lead-003",
    customer: "Customer C",
    employee: "Employee Z",
    model: "Eicher 380",
  },
];

// Workshop List Data
const workshopListData = [
  {
    jobCardNo: "JC-001",
    jobCardDate: "2026-07-25",
    customerName: "Rajesh Kumar",
    mobileNo: "+91 98765 43210",
    model: "Mahindra 265 DI",
    serviceType: "Major Repair",
    workStart: "10:00 AM",
    workEnd: "02:30 PM",
    mechanicalWorkStartTime: "10:30 AM", // Add this
    mechanicalWorkEndTime: "02:00 PM", // Add this
    totalAmount: "₹12,500",
    statusReport: "Completed",
    warranty: "Yes",
  },
  {
    jobCardNo: "JC-002",
    jobCardDate: "2026-07-24",
    customerName: "Priya Sharma",
    mobileNo: "+91 87654 32109",
    model: "Swaraj 744 FE",
    serviceType: "Regular Service",
    workStart: "11:30 AM",
    workEnd: "01:45 PM",
    mechanicalWorkStartTime: "11:45 AM", // Add this
    mechanicalWorkEndTime: "01:30 PM", // Add this
    totalAmount: "₹5,200",
    statusReport: "In Progress",
    warranty: "No",
  },
  {
    jobCardNo: "JC-003",
    jobCardDate: "2026-07-24",
    customerName: "Amit Singh",
    mobileNo: "+91 76543 21098",
    model: "Eicher 380",
    serviceType: "Engine Overhaul",
    workStart: "09:00 AM",
    workEnd: "05:00 PM",
    mechanicalWorkStartTime: "09:30 AM", // Add this
    mechanicalWorkEndTime: "04:30 PM", // Add this
    totalAmount: "₹18,750",
    statusReport: "Pending",
    warranty: "Yes",
  },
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
    <div className="flex flex-shrink-0 items-center justify-between bg-primary-600 px-4 py-3 text-white">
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
              Welcome, Vehicle Incharge 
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




 



    </div>
  );
};

export default Dashboard;
