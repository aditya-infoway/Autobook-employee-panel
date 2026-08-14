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
import { DatePicker } from "@/components/shared/form/Datepicker";
import { useNavigate } from "react-router";

// ─── STATIC MOCK DATA ──────────────────────────────────────────────────────

const STATIC_TODAY_FOLLOWUPS = [
  {
    id: 1,
    leadId: "LEAD-001",
    dmsEnquiryNo: "DMS-2026-001",
    dmsEnquiryDate: "25 Jul 2026",
    customerName: "Rohit Parab",
    contact: "9876543210",
    leadStatus: "Hot",
    createdBy: "Admin",
    lCallResponse: "Interested",
    enquiryStatus: "Follow-up",
    time: "10:30 AM",
    fCount: 3,
    ageLead: "5 days",
    view: "View",
    lastUpdate: "25 Jul 2026",
    status: "Pending",
  },
  {
    id: 2,
    leadId: "LEAD-002",
    dmsEnquiryNo: "DMS-2026-002",
    dmsEnquiryDate: "24 Jul 2026",
    customerName: "Ankita Ghavanalkar",
    contact: "8765432109",
    leadStatus: "Warm",
    createdBy: "Sales Executive",
    lCallResponse: "Not Interested",
    enquiryStatus: "Cold",
    time: "11:45 AM",
    fCount: 1,
    ageLead: "2 days",
    view: "View",
    lastUpdate: "24 Jul 2026",
    status: "Completed",
  },
  {
    id: 3,
    leadId: "LEAD-003",
    dmsEnquiryNo: "DMS-2026-003",
    dmsEnquiryDate: "23 Jul 2026",
    customerName: "Rakesh Naik",
    contact: "7654321098",
    leadStatus: "Cold",
    createdBy: "Team Leader",
    lCallResponse: "Call Back Later",
    enquiryStatus: "Warm",
    time: "02:15 PM",
    fCount: 5,
    ageLead: "7 days",
    view: "View",
    lastUpdate: "23 Jul 2026",
    status: "In Progress",
  },
  {
    id: 4,
    leadId: "LEAD-004",
    dmsEnquiryNo: "DMS-2026-004",
    dmsEnquiryDate: "22 Jul 2026",
    customerName: "Priya Singh",
    contact: "6543210987",
    leadStatus: "Hot",
    createdBy: "Marketing",
    lCallResponse: "Interested",
    enquiryStatus: "Follow-up",
    time: "04:00 PM",
    fCount: 2,
    ageLead: "3 days",
    view: "View",
    lastUpdate: "22 Jul 2026",
    status: "Pending",
  },
  {
    id: 5,
    leadId: "LEAD-005",
    dmsEnquiryNo: "DMS-2026-005",
    dmsEnquiryDate: "21 Jul 2026",
    customerName: "Vikram Reddy",
    contact: "5432109876",
    leadStatus: "Warm",
    createdBy: "Sales Executive",
    lCallResponse: "Not Available",
    enquiryStatus: "Cold",
    time: "09:30 AM",
    fCount: 4,
    ageLead: "6 days",
    view: "View",
    lastUpdate: "21 Jul 2026",
    status: "Pending",
  },
];

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

export default function TodayFollowups() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [search, setSearch] = useState("");

  // ─── HANDLERS ────────────────────────────────────────────────────────────

  const handleRefresh = () => {
    console.log("Refreshing data...");
  };

  const handleView = (field: string, id: number) => {
    console.log(`Viewing ${field} for record ${id}`);
    navigate(`/lead-master/follow-up/${id}`);
  };

  // ─── FILTER & PAGINATION ──────────────────────────────────────────────────

  const filteredData = STATIC_TODAY_FOLLOWUPS.filter((item) => {
    const searchLower = search.toLowerCase();
    return (
      item.leadId.toLowerCase().includes(searchLower) ||
      (item.dmsEnquiryNo &&
        item.dmsEnquiryNo.toLowerCase().includes(searchLower)) ||
      item.customerName.toLowerCase().includes(searchLower) ||
      item.contact.includes(search) ||
      item.createdBy.toLowerCase().includes(searchLower)
    );
  });

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  // ─── STATUS COLOR HELPERS ────────────────────────────────────────────────

  const getLeadStatusColor = (status: string) => {
    const statusColors: Record<string, string> = {
      Hot: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      Warm: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
      Cold: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    };
    return (
      statusColors[status] ||
      "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400"
    );
  };

  const getEnquiryStatusColor = (status: string) => {
    const statusColors: Record<string, string> = {
      "Follow-up":
        "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
      Hot: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      Warm: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
      Cold: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    };
    return (
      statusColors[status] ||
      "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400"
    );
  };

  const getStatusColor = (status: string) => {
    const statusColors: Record<string, string> = {
      Pending:
        "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      "In Progress":
        "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      Completed:
        "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    };
    return (
      statusColors[status] ||
      "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400"
    );
  };

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            Today Follow-ups
          </h1>
          <p className="dark:text-dark-300 mt-1 text-sm text-gray-500">
            View all follow-ups scheduled for today
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
          <button
            title="Export Excel"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-emerald-50"
          >
            <FaFileExcel className="h-6 w-6 text-emerald-600" />
          </button>

          <button
            title="Export PDF"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-red-50"
          >
            <FaFilePdf className="h-6 w-6 text-red-600" />
          </button>

          <button
            title="Refresh"
            onClick={handleRefresh}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-gray-100"
          >
            <ArrowPathIcon className="h-6 w-6 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative w-full max-w-md">
        <MagnifyingGlassIcon className="absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search by Lead ID, Customer, Contact, Created By..."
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
          <Table className="w-full min-w-[1800px]">
            <THead className="dark:bg-dark-700/60 dark:border-dark-600 border-b border-gray-200 bg-gray-100">
              <Tr>
                <Th className="w-12 text-center text-[11px]">SR NO.</Th>
                <Th className="text-center text-[11px]">Lead Id</Th>
                <Th className="text-center text-[11px]">DMS Enquiry No</Th>
                <Th className="text-center text-[11px]">DMS Enquiry Date</Th>
                <Th className="text-center text-[11px]">Customer Name</Th>
                <Th className="text-center text-[11px]">Contact</Th>
                <Th className="text-center text-[11px]">Lead Status</Th>
                <Th className="text-center text-[11px]">Created By</Th>
                <Th className="text-center text-[11px]">L Call Response</Th>
                <Th className="text-center text-[11px]">Enquiry Status</Th>
                <Th className="text-center text-[11px]">Time</Th>
                <Th className="text-center text-[11px]">F-Count</Th>
                <Th className="text-center text-[11px]">Age Lead</Th>
                <Th className="text-center text-[11px]">View</Th>
                <Th className="text-center text-[11px]">Last Update</Th>
                <Th className="text-center text-[11px]">Status</Th>
              </Tr>
            </THead>

            <TBody className="dark:divide-dark-700 divide-y divide-gray-200">
              {currentItems.map((item, index) => (
                <Tr
                  key={item.id}
                  className="dark:hover:bg-dark-700/40 align-middle transition-colors hover:bg-gray-50/30"
                >
                  <Td className="py-3 text-center text-[12px] font-medium text-gray-500">
                    {indexOfFirstItem + index + 1}
                  </Td>
                  <Td className="py-3 text-center text-[12px] font-medium text-gray-900 dark:text-white">
                    {item.leadId}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.dmsEnquiryNo}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.dmsEnquiryDate}
                  </Td>
                  <Td className="py-3 text-center text-[12px] font-medium text-gray-900 dark:text-white">
                    {item.customerName}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.contact}
                  </Td>
                  <Td className="py-3 text-center">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getLeadStatusColor(item.leadStatus)}`}
                    >
                      {item.leadStatus}
                    </span>
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.createdBy}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.lCallResponse}
                  </Td>
                  <Td className="py-3 text-center">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getEnquiryStatusColor(item.enquiryStatus)}`}
                    >
                      {item.enquiryStatus}
                    </span>
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.time}
                  </Td>
                  <Td className="py-3 text-center text-[12px] font-semibold text-blue-600 dark:text-blue-400">
                    {item.fCount}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.ageLead}
                  </Td>
                  <Td className="py-3 text-center">
                    <button
                      onClick={() => handleView("View", item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-blue-500 text-blue-600 transition hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-900/20"
                      title="View Details"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </button>
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.lastUpdate}
                  </Td>
                  <Td className="py-3 text-center">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </Td>
                </Tr>
              ))}
              {currentItems.length === 0 && (
                <Tr>
                  <Td
                    colSpan={16}
                    className="py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    No follow-ups found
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
