import React, { useState } from "react";
import {
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import { FaFilePdf, FaFileExcel } from "react-icons/fa";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";
import { useNavigate } from "react-router";
import { DatePicker } from "@/components/shared/form/Datepicker";

// ─── STATIC MOCK DATA ──────────────────────────────────────────────────────

const STATIC_ENQUIRY_STATUS = [
  {
    id: 1,
    enquiryStatus: "New Enquiry",
    totalEnq: 200,
    pending: 40,
    alloted: 50,
    sold: 80,
    regiProcess: 20,
    lost: 10,
  },
  {
    id: 2,
    enquiryStatus: "Follow Up",
    totalEnq: 180,
    pending: 30,
    alloted: 60,
    sold: 60,
    regiProcess: 15,
    lost: 15,
  },
  {
    id: 3,
    enquiryStatus: "Test Drive Done",
    totalEnq: 120,
    pending: 15,
    alloted: 40,
    sold: 50,
    regiProcess: 10,
    lost: 5,
  },
  {
    id: 4,
    enquiryStatus: "Negotiation",
    totalEnq: 90,
    pending: 10,
    alloted: 30,
    sold: 35,
    regiProcess: 8,
    lost: 7,
  },
  {
    id: 5,
    enquiryStatus: "Booking Done",
    totalEnq: 250,
    pending: 20,
    alloted: 80,
    sold: 120,
    regiProcess: 20,
    lost: 10,
  },
  {
    id: 6,
    enquiryStatus: "Order Canceled",
    totalEnq: 40,
    pending: 5,
    alloted: 5,
    sold: 5,
    regiProcess: 0,
    lost: 25,
  },
];

// Mock data for chart and model analysis
const MODEL_ANALYSIS_DATA = [
  { model: "New Enquiry", enquiries: 200 },
  { model: "Follow Up", enquiries: 180 },
  { model: "Test Drive Done", enquiries: 120 },
  { model: "Negotiation", enquiries: 90 },
  { model: "Booking Done", enquiries: 250 },
  { model: "Order Canceled", enquiries: 40 },
];

// ─── TOGGLE SWITCH COMPONENT ──────────────────────────────────────────────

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
      className={`relative h-5 w-10 flex-shrink-0 rounded-full transition-all ${
        active ? color : "bg-gray-300 dark:bg-gray-600"
      }`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
          active ? "left-5.5" : "left-0.5"
        }`}
      />
      <span className="sr-only">{label}</span>
    </button>
  );
};

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

export default function EnquiryStatus() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [statusToggle, setStatusToggle] = useState<string>("hot");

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

  const handleRefresh = () => {
    console.log("Refreshing data...");
  };

const handleView = (field: string, id: number) => {
    switch (field) {
      case "Total Enq.":
        navigate(`/dreport/totalenquiry/${id}`);
        break;
      case "Pending":
        navigate(`/dreport/pending/${id}`);
        break;
      case "Lost":
        navigate(`/dreport/lost/${id}`);
        break;
      case "Alloted":
        navigate(`/dreport/alloted/${id}`);
        break;
      case "Sold":
        navigate(`/dreport/sold/${id}`);
        break;
      case "Regi. Process":
        navigate(`/dreport/regiprocess/${id}`);
        break;
      default:
        break;
    }
  };

  // Get value based on toggle selection for a specific item
  const getToggleValue = (item: any, toggle: string) => {
    switch (toggle) {
      case "hot":
        return item.totalEnq;
      case "warm":
        return Math.floor(item.totalEnq * 0.7);
      case "cold":
        return Math.floor(item.totalEnq * 0.4);
      case "booked":
        return Math.floor(item.totalEnq * 0.5);
      case "alloted":
        return item.alloted;
      case "sold":
        return item.sold;
      case "regin":
        return item.regiProcess;
      case "lost":
        return item.lost;
      default:
        return item.totalEnq;
    }
  };

  const getTogglePercentage = (item: any, toggle: string) => {
    const value = getToggleValue(item, toggle);
    return Math.round((value / item.totalEnq) * 100);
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

  // Filter and Pagination Logic
  const filteredData = STATIC_ENQUIRY_STATUS.filter((item) => {
    const searchLower = search.toLowerCase();
    return item.enquiryStatus.toLowerCase().includes(searchLower);
  });

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  // Find max value for chart scaling
  const maxEnquiries = Math.max(
    ...MODEL_ANALYSIS_DATA.map((item) => item.enquiries),
    0,
  );

  // Calculate totals for the analysis table
  const totalEnquiry = STATIC_ENQUIRY_STATUS.reduce(
    (sum, item) => sum + item.totalEnq,
    0,
  );
  const totalToggleValue = STATIC_ENQUIRY_STATUS.reduce(
    (sum, item) => sum + getToggleValue(item, statusToggle),
    0,
  );
  const totalTogglePercentage = Math.round(
    (totalToggleValue / totalEnquiry) * 100,
  );

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            Enquiry Status
          </h1>
          <p className="dark:text-dark-300 mt-1 text-sm text-gray-500">
            View enquiry status wise performance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Date Filter */}
          <div className="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-2 py-1.5 text-xs text-gray-700 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
            <DatePicker
              options={{
                mode: "range",
                dateFormat: "d-m-Y",
                defaultDate: ["2026-01-07", "2026-07-28"],
              }}
              placeholder="Select date range..."
              className="w-48 border-none bg-transparent p-0 text-xs text-gray-700 focus:ring-0 focus:outline-none dark:text-gray-200"
            />
          </div>

          {/* Action Icon Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              title="Export PDF"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-red-50 dark:border-gray-700 dark:bg-gray-800"
            >
              <FaFilePdf className="h-6 w-6 text-red-600" />
            </button>
            <button
              title="Export Excel"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-emerald-50 dark:border-gray-700 dark:bg-gray-800"
            >
              <FaFileExcel className="h-6 w-6 text-emerald-600" />
            </button>
            <button
              title="Refresh"
              onClick={handleRefresh}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800"
            >
              <ArrowPathIcon className="h-6 w-6 text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Section (Chart & Model Analysis) */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Bar Chart Card */}
          <div className="rounded-md border border-gray-200 bg-white p-4 shadow-sm lg:col-span-7 dark:border-gray-700 dark:bg-gray-800">
            <div className="relative h-64 w-full pt-4">
              {/* Y-Axis Labels with Gridlines */}
              <div className="absolute inset-0 flex flex-col justify-between text-xs text-gray-400">
                {[6, 5, 4, 3, 2, 1, 0].map((val) => (
                  <div key={val} className="flex items-center gap-2">
                    <span className="w-3 text-right">{val}</span>
                    <div className="h-[1px] w-full bg-gray-100 dark:bg-gray-700" />
                  </div>
                ))}
              </div>

              {/* Bars */}
              <div className="absolute right-0 bottom-6 left-6 flex h-48 items-end justify-around">
                {MODEL_ANALYSIS_DATA.map((item, index) => {
                  const heightPercent = (item.enquiries / maxEnquiries) * 100;
                  const barHeight = Math.max((heightPercent / 100) * 48, 4);
                  return (
                    <div key={index} className="flex flex-col items-center">
                      <div
                        className="w-8 rounded-t-sm bg-[#033ba1] transition-all hover:opacity-80 dark:bg-blue-500"
                        style={{ height: `${barHeight}px` }}
                      />
                      <span className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                        {item.enquiries}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* X-Axis Labels */}
              <div className="absolute right-0 bottom-0 left-6 flex justify-around text-xs text-gray-400">
                {MODEL_ANALYSIS_DATA.map((item, index) => (
                  <span key={index} className="text-center">
                    {item.model.length > 10
                      ? item.model.substring(0, 10) + "..."
                      : item.model}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Enquiry Status Analysis Card with Toggle */}
          <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm lg:col-span-5 dark:border-gray-700 dark:bg-gray-800">
            <div className="bg-[#033ba1] px-4 py-2.5">
              <h2 className="text-sm font-semibold text-white">
                Enquiry Status Analysis
              </h2>
            </div>

            <div className="overflow-x-auto">
              <Table className="w-full text-left text-xs">
                <THead className="border-b border-gray-200 bg-blue-50/50 dark:border-gray-700 dark:bg-gray-700/50">
                  <Tr>
                    <Th className="px-4 py-2 font-semibold text-gray-700 uppercase dark:text-gray-300">
                      ENQUIRY STATUS
                    </Th>
                    <Th className="px-4 py-2 text-right font-semibold text-gray-700 uppercase dark:text-gray-300">
                      ENQUIRIES
                    </Th>
                    <Th className="px-4 py-2 text-right font-semibold text-gray-700 uppercase dark:text-gray-300">
                      {getToggleLabel(statusToggle)} (%)
                    </Th>
                  </Tr>
                </THead>
                <TBody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {STATIC_ENQUIRY_STATUS.map((row, idx) => (
                    <Tr
                      key={idx}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <Td className="px-4 py-2.5 text-gray-800 dark:text-gray-200">
                        {row.enquiryStatus}
                      </Td>
                      <Td className="px-4 py-2.5 text-right font-medium text-gray-800 dark:text-gray-200">
                        {row.totalEnq}
                      </Td>
                      <Td className="px-4 py-2.5 text-right font-medium text-blue-600 dark:text-blue-400">
                        {getToggleValue(row, statusToggle)} (
                        {getTogglePercentage(row, statusToggle)}%)
                      </Td>
                    </Tr>
                  ))}
                  {/* Total Row */}
                  <Tr className="bg-gray-50 dark:bg-gray-700/50">
                    <Td className="px-4 py-2.5 font-semibold text-gray-900 dark:text-white">
                      Total
                    </Td>
                    <Td className="px-4 py-2.5 text-right font-semibold text-gray-900 dark:text-white">
                      {totalEnquiry}
                    </Td>
                    <Td className="px-4 py-2.5 text-right font-semibold text-blue-600 dark:text-blue-400">
                      {totalToggleValue} ({totalTogglePercentage}%)
                    </Td>
                  </Tr>
                </TBody>
              </Table>
            </div>

            {/* Toggle Switches */}
            <div className="border-t border-gray-200 bg-gray-50 p-2.5 dark:border-gray-700 dark:bg-gray-800">
              <div className="grid grid-cols-4 gap-1">
                {toggleOptions.map((option) => (
                  <div
                    key={option.id}
                    className="flex items-center justify-center gap-1"
                  >
                    <ToggleSwitch
                      active={statusToggle === option.id}
                      onClick={() => setStatusToggle(option.id)}
                      label={option.label}
                      color={getToggleActiveColor(option.id)}
                    />
                    <span className="min-w-[20px] text-[9px] font-medium text-gray-700 lg:text-[10px] xl:text-xs dark:text-gray-300">
                      {option.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Title */}
      <div>
        <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
          Enquiry Status Report
        </h1>
      </div>

      {/* Search */}
      <div className="relative w-full max-w-md">
        <MagnifyingGlassIcon className="absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search by enquiry status..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="dark:border-dark-500 dark:bg-dark-800 w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-4 pl-10 text-sm outline-none"
        />
      </div>

      {/* Table */}
      <div className="dark:bg-dark-800 dark:border-dark-700 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <Table className="w-full min-w-[900px]">
            <THead className="dark:bg-dark-700/60 dark:border-dark-600 border-b border-gray-200 bg-gray-100">
              <Tr>
                <Th className="w-12 text-center text-[11px]">Sr No.</Th>
                <Th className="text-[11px]">Enquiry Status</Th>
                <Th className="text-[11px] text-center">Total Enq.</Th>
                <Th className="text-[11px] text-center">Pending</Th>
                <Th className="text-[11px] text-center">Alloted</Th>
                <Th className="text-[11px] text-center">Sold</Th>
                <Th className="text-[11px] text-center">Regi. Process</Th>
                <Th className="text-[11px] text-center">Lost</Th>
              </Tr>
            </THead>

            <TBody className="dark:divide-dark-700 divide-y divide-gray-200">
              {currentItems.map((item, index) => (
                <Tr
                  key={item.id}
                  className="dark:hover:bg-dark-700/40 transition-colors hover:bg-gray-50/30 align-middle"
                >
                  <Td className="py-3 text-[12px] text-gray-500 text-center font-medium">
                    {indexOfFirstItem + index + 1}
                  </Td>
                  <Td className="py-3 text-[12px] font-medium text-gray-900 dark:text-white">
                    {item.enquiryStatus}
                  </Td>

                  {/* Total Enq. - View Icon */}
                  <Td className="py-3 text-center">
                    {item.totalEnq}
                  </Td>

                  {/* Pending - View Icon */}
                  <Td className="py-3 text-center">
                    <button
                      onClick={() => handleView("Pending", item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-yellow-500 text-yellow-600 transition hover:bg-yellow-50 dark:border-yellow-400 dark:text-yellow-400 dark:hover:bg-yellow-900/20"
                      title="View Pending"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </button>
                  </Td>

                  {/* Alloted - View Icon */}
                  <Td className="py-3 text-center">
                    <button
                      onClick={() => handleView("Alloted", item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-green-500 text-green-600 transition hover:bg-green-50 dark:border-green-400 dark:text-green-400 dark:hover:bg-green-900/20"
                      title="View Alloted"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </button>
                  </Td>

                  {/* Sold - View Icon */}
                  <Td className="py-3 text-center">
                    <button
                      onClick={() => handleView("Sold", item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500 text-emerald-600 transition hover:bg-emerald-50 dark:border-emerald-400 dark:text-emerald-400 dark:hover:bg-emerald-900/20"
                      title="View Sold"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </button>
                  </Td>

                  {/* Regi. Process - View Icon */}
                  <Td className="py-3 text-center">
                    <button
                      onClick={() => handleView("Regi. Process", item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-purple-500 text-purple-600 transition hover:bg-purple-50 dark:border-purple-400 dark:text-purple-400 dark:hover:bg-purple-900/20"
                      title="View Registration Process"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </button>
                  </Td>

                  {/* Lost - View Icon */}
                  <Td className="py-3 text-center">
                    <button
                      onClick={() => handleView("Lost", item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-500 text-red-600 transition hover:bg-red-50 dark:border-red-400 dark:text-red-400 dark:hover:bg-red-900/20"
                      title="View Lost"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </button>
                  </Td>
                </Tr>
              ))}
              {currentItems.length === 0 && (
                <Tr>
                  <Td
                    colSpan={8}
                    className="py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    No records found
                  </Td>
                </Tr>
              )}
            </TBody>
          </Table>
        </div>

        {/* Pagination */}
        {totalItems > 0 && (
          <div className="dark:border-dark-700 dark:bg-dark-800 flex flex-col gap-4 rounded-b-xl border-t border-gray-200 bg-white px-4 py-4 md:flex-row md:items-center">
            <div className="order-1 flex items-center justify-center gap-2 text-sm text-gray-600 md:w-1/3 md:justify-start dark:text-gray-400">
              <span>Show</span>
              <div className="w-20">
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="dark:border-dark-600 dark:bg-dark-700 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 shadow-sm focus:outline-none dark:text-gray-200"
                >
                  {[10, 20, 30, 40, 50, 100].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <span>entries</span>
            </div>

            <div className="order-2 flex justify-center md:w-1/3">
              <div className="dark:border-dark-700 dark:bg-dark-800 inline-flex items-center space-x-1 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="dark:hover:bg-dark-700 inline-flex size-8 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent dark:text-gray-400"
                >
                  <ChevronLeftIcon className="size-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors ${
                        page === currentPage
                          ? "bg-primary-500 text-white"
                          : "dark:hover:bg-dark-700 text-gray-600 hover:bg-gray-100 dark:text-gray-300"
                      }`}
                    >
                      {page}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="dark:hover:bg-dark-700 inline-flex size-8 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent dark:text-gray-400"
                >
                  <ChevronRightIcon className="size-4" />
                </button>
              </div>
            </div>

            <div className="order-3 flex items-center justify-center text-sm text-gray-500 select-none md:w-1/3 md:justify-end dark:text-gray-400">
              <span>
                {totalItems === 0 ? 0 : indexOfFirstItem + 1} -{" "}
                {Math.min(indexOfLastItem, totalItems)} of {totalItems} entries
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}