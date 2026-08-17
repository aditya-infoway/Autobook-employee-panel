import React, { useState } from "react";
import {
  ShoppingCart,
  DollarSign,
  BarChart3,
  TrendingUp,
  CalendarDays,
  ClipboardList,
} from "lucide-react";

// ============================================================
// STATISTICS DATA
// ============================================================

const statData = [
  {
    title: "Pending Registration",
    value: "5",
    icon: ClipboardList,
    gradient: "from-purple-500 to-purple-700",
    text: "text-purple-100",
    iconBg: "bg-white/20",
  },
];

// ============================================================
// PENDING REGISTRATION DATA
// ============================================================

const pendingRegistrationData = [
  {
    qNo: "Q/25-26/017/R1",
    dmsEnquiryNo: "DMS-2026-001",
    dmsEnquiryDate: "25 Jul 2026",
    applicationNo: "APP-2026-001",
    applicationDate: "26 Jul 2026",
    invoiceNo: "INV-001",
    invoiceDate: "24 Jul 2026",
    customerName: "Rohit Parab",
    number: "9876543210",
    model: "ACCESS 125",
    variant: "DISC RC ABS",
    colour: "Pearl Precious White",
    chassisNo: "CH-2026-001",
  },
  {
    qNo: "Q/25-26/021/R1",
    dmsEnquiryNo: "DMS-2026-002",
    dmsEnquiryDate: "24 Jul 2026",
    applicationNo: "APP-2026-002",
    applicationDate: "25 Jul 2026",
    invoiceNo: "INV-002",
    invoiceDate: "23 Jul 2026",
    customerName: "Ankita Ghavanalkar",
    number: "8765432109",
    model: "BURGMAN STREET",
    variant: "STANDARD",
    colour: "Metallic Blue",
    chassisNo: "CH-2026-002",
  },
  {
    qNo: "Q/25-26/022/R2",
    dmsEnquiryNo: "DMS-2026-003",
    dmsEnquiryDate: "23 Jul 2026",
    applicationNo: "APP-2026-003",
    applicationDate: "24 Jul 2026",
    invoiceNo: "INV-003",
    invoiceDate: "22 Jul 2026",
    customerName: "Rakesh Naik",
    number: "7654321098",
    model: "GIXXER SF",
    variant: "SPORT",
    colour: "Metallic Red",
    chassisNo: "CH-2026-003",
  },
  {
    qNo: "Q/25-26/026",
    dmsEnquiryNo: "DMS-2026-004",
    dmsEnquiryDate: "22 Jul 2026",
    applicationNo: "APP-2026-004",
    applicationDate: "23 Jul 2026",
    invoiceNo: "INV-004",
    invoiceDate: "21 Jul 2026",
    customerName: "Priya Singh",
    number: "6543210987",
    model: "AVENIS",
    variant: "STANDARD",
    colour: "Pearl White",
    chassisNo: "CH-2026-004",
  },
  {
    qNo: "Q/25-26/034/R11",
    dmsEnquiryNo: "DMS-2026-005",
    dmsEnquiryDate: "21 Jul 2026",
    applicationNo: "APP-2026-005",
    applicationDate: "22 Jul 2026",
    invoiceNo: "INV-005",
    invoiceDate: "20 Jul 2026",
    customerName: "Vikram Reddy",
    number: "5432109876",
    model: "ACCESS 125",
    variant: "DISC",
    colour: "Pearl Grace White",
    chassisNo: "CH-2026-005",
  },
];

// ============================================================
// MAIN DASHBOARD COMPONENT
// ============================================================

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 md:p-6 dark:bg-gray-900">
      {/* ===== SECTION 1: WELCOME HEADER ===== */}
      <div className="bg-primary-600 dark:from-primary-800 dark:to-primary-900 relative overflow-hidden rounded-2xl bg-gradient-to-r p-4 shadow-lg md:p-5">
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/5 blur-2xl"></div>

        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white md:text-3xl">
              Welcome, RTO Registration
            </h1>
          </div>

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

      {/* ===== SECTION 2: STATISTICS CARDS ===== */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 md:gap-6 xl:grid-cols-1">
        {statData.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={index}
              className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${stat.gradient} w-1/2 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className="flex items-start justify-start">
                <div className={`${stat.iconBg} rounded-lg p-3`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <div className="pl-4 text-left">
                  <p className={`text-sm font-medium ${stat.text}`}>
                    {stat.title}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-white md:text-3xl">
                    {stat.value}
                  </p>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 h-20 w-20 rounded-full bg-white/10 blur-sm"></div>
            </div>
          );
        })}
      </div>

      {/* ===== SECTION 3: PENDING REGISTRATION TABLE ===== */}
      <div className="overflow-hidden rounded-xl border border-gray-200/80 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-800">
        <div className="bg-primary-600 px-6 py-3.5">
          <h3 className="text-base font-bold text-white">
            Pending Registration
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-500/20 text-gray-800 dark:bg-gray-700/60 dark:text-gray-200">
              <tr className="whitespace-nowrap">
                <th className="px-4 py-3 font-semibold">Q. No.</th>
                <th className="px-4 py-3 font-semibold">DMS Enquiry No.</th>
                <th className="px-4 py-3 font-semibold">DMS Enquiry Date</th>
                <th className="px-4 py-3 font-semibold">Application No.</th>
                <th className="px-4 py-3 font-semibold">Application Date</th>
                <th className="px-4 py-3 font-semibold">Invoice No.</th>
                <th className="px-4 py-3 font-semibold">Invoice Date</th>
                <th className="px-4 py-3 font-semibold">Customer Name</th>
                <th className="px-4 py-3 font-semibold">Number</th>
                <th className="px-4 py-3 font-semibold">Model</th>
                <th className="px-4 py-3 font-semibold">Variant</th>
                <th className="px-4 py-3 font-semibold">Colour</th>
                <th className="px-4 py-3 font-semibold">Chassis No</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
              {pendingRegistrationData.map((item, index) => (
                <tr
                  key={index}
                  className="whitespace-nowrap transition-colors hover:bg-gray-50/60 dark:hover:bg-gray-700/30"
                >
                  <td className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">
                    {item.qNo}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                    {item.dmsEnquiryNo}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                    {item.dmsEnquiryDate}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">
                    {item.applicationNo}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                    {item.applicationDate}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">
                    {item.invoiceNo}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                    {item.invoiceDate}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-800 uppercase dark:text-gray-200">
                    {item.customerName}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                    {item.number}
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
                  <td className="px-4 py-3 font-mono text-gray-600 dark:text-gray-400">
                    {item.chassisNo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
