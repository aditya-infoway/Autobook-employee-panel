import React, { useState } from "react";
import {
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import { FaFilePdf, FaFileExcel } from "react-icons/fa";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";
import { DatePicker } from "@/components/shared/form/Datepicker";
import { useNavigate } from "react-router";

// ─── STATIC MOCK DATA ──────────────────────────────────────────────────────

const STATIC_PRIMARY_REPORT = [
  {
    id: 1,
    qNo: "Q/25-26/017/R1",
    dmsEnquiryNo: "",
    dmsEnquiryDate: "",
    customerName: "Test Sales",
    number: "9876543210",
    leadCreatedBy: "sales Ma",
    paymentBy: "sales Ma",
    allotBy: "sales Ma",
    invoice: "",
    invoiceStatus: "Pending",
  },
  {
    id: 2,
    qNo: "Q/25-26/021/R1",
    dmsEnquiryNo: "",
    dmsEnquiryDate: "",
    customerName: "test sales executie",
    number: "5451254541",
    leadCreatedBy: "keval",
    paymentBy: "keval",
    allotBy: "keval",
    invoice: "dipesh",
    invoiceStatus: "Complete",
  },
  {
    id: 3,
    qNo: "Q/25-26/022/R2",
    dmsEnquiryNo: "",
    dmsEnquiryDate: "",
    customerName: "team leader test",
    number: "5451574541",
    leadCreatedBy: "dipesh",
    paymentBy: "dipesh",
    allotBy: "dipesh",
    invoice: "dipesh",
    invoiceStatus: "Complete",
  },
  {
    id: 4,
    qNo: "Q/25-26/026",
    dmsEnquiryNo: "",
    dmsEnquiryDate: "",
    customerName: "advi job",
    number: "6547899321",
    leadCreatedBy: "keval",
    paymentBy: "keval",
    allotBy: "dipesh",
    invoice: "",
    invoiceStatus: "Pending",
  },
  {
    id: 5,
    qNo: "Q/25-26/034/R11",
    dmsEnquiryNo: "",
    dmsEnquiryDate: "",
    customerName: "advi job",
    number: "6547899321",
    leadCreatedBy: "sales Ma",
    paymentBy: "sales Ma",
    allotBy: "sales Ma",
    invoice: "",
    invoiceStatus: "Pending",
  },
];

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

export default function PrimaryReport() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [search, setSearch] = useState("");

  // ─── HANDLERS ────────────────────────────────────────────────────────────

  const handleRefresh = () => {
    console.log("Refreshing data...");
  };

  // ─── FILTER & PAGINATION ──────────────────────────────────────────────────

  const filteredData = STATIC_PRIMARY_REPORT.filter((item) => {
    const searchLower = search.toLowerCase();
    return (
      item.qNo.toLowerCase().includes(searchLower) ||
      (item.dmsEnquiryNo && item.dmsEnquiryNo.toLowerCase().includes(searchLower)) ||
      item.customerName.toLowerCase().includes(searchLower) ||
      item.number.includes(search) ||
      (item.invoice && item.invoice.toLowerCase().includes(searchLower))
    );
  });

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  // ─── INVOICE STATUS COLOR HELPER ────────────────────────────────────────

  const getInvoiceStatusColor = (status: string) => {
    const statusColors: Record<string, string> = {
      "Complete": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      "Pending": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      "Partially Paid": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      "Overdue": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    };
    return statusColors[status] || "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400";
  };

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            Primary Report
          </h1>
          <p className="dark:text-dark-300 mt-1 text-sm text-gray-500">
            View primary sales and enquiry reports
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
          placeholder="Search by Q. No, Customer, Number, Invoice..."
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
          <Table className="w-full min-w-[1400px]">
            <THead className="dark:bg-dark-700/60 dark:border-dark-600 border-b border-gray-200 bg-gray-100">
              <Tr>
                <Th className="w-12 text-center text-[11px]">Sr No.</Th>
                <Th className="text-center text-[11px]">Q. No</Th>
                <Th className="text-center text-[11px]">DMS Enquiry No</Th>
                <Th className="text-center text-[11px]">DMS Enquiry Date</Th>
                <Th className="text-center text-[11px]">Customer Name</Th>
                <Th className="text-center text-[11px]">Number</Th>
                <Th className="text-center text-[11px]">Lead Created by</Th>
                <Th className="text-center text-[11px]">Payment by</Th>
                <Th className="text-center text-[11px]">Allot by</Th>
                <Th className="text-center text-[11px]">Invoice</Th>
                <Th className="text-center text-[11px]">Invoice Status</Th>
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
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.qNo}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-400 dark:text-gray-500">
                    {item.dmsEnquiryNo || "-"}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-400 dark:text-gray-500">
                    {item.dmsEnquiryDate || "-"}
                  </Td>
                  <Td className="py-3 text-center text-[12px] font-medium text-gray-900 dark:text-white">
                    {item.customerName}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.number}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.leadCreatedBy}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.paymentBy}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                    {item.allotBy}
                  </Td>
                  <Td className="py-3 text-center text-[12px] text-gray-400 dark:text-gray-500">
                    {item.invoice || "-"}
                  </Td>
                  <Td className="py-3 text-center">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getInvoiceStatusColor(item.invoiceStatus)}`}
                    >
                      {item.invoiceStatus}
                    </span>
                  </Td>
                </Tr>
              ))}
              {currentItems.length === 0 && (
                <Tr>
                  <Td
                    colSpan={11}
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