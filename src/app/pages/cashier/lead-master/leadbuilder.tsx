import React, { useState } from "react";
import {
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
  PencilSquareIcon,
  TrashIcon,
  PlusIcon,
  FunnelIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import { FaFilePdf, FaFileExcel } from "react-icons/fa";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";

// ─── TYPES & INTERFACES ─────────────────────────────────────────────────────

interface LeadData {
  srNo: number;
  quotationNo: string;
  dmsEnquiryNo: string;
  dmsEnquiryDate: string;
  customer: string;
  contactNo: string;
  city: string;
  model: string;
  variant: string;
  colour: string;
  invoiceAmount: string;
  receivedAmount: string;
  pendingAmount: string;
  leadCreatedBy: string;
  status?: "pending" | "partial" | "paid" | "overdue";
}

interface LeadBuilderProps {
  data?: LeadData[];
  onView?: (row: LeadData) => void;
  onEdit?: (row: LeadData) => void;
  onDelete?: (row: LeadData) => void;
  onAdd?: () => void;
  onExport?: () => void;
  onFilter?: (filters: any) => void;
  title?: string;
  showExport?: boolean;
  showAdd?: boolean;
  showFilters?: boolean;
  rowsPerPage?: number;
}

// ─── SAMPLE DATA ────────────────────────────────────────────────────────────

const sampleLeadData: LeadData[] = [
  {
    srNo: 1,
    quotationNo: "QT-2026-001",
    dmsEnquiryNo: "DMS-2026-1001",
    dmsEnquiryDate: "15-08-2026",
    customer: "Rajesh Kumar",
    contactNo: "+91 98765 43210",
    city: "Mumbai",
    model: "Mahindra 265 DI",
    variant: "4x4 Deluxe",
    colour: "Red",
    invoiceAmount: "2,50,000",
    receivedAmount: "1,00,000",
    pendingAmount: "1,50,000",
    leadCreatedBy: "Amit Sharma",
    status: "partial",
  },
  {
    srNo: 2,
    quotationNo: "QT-2026-002",
    dmsEnquiryNo: "DMS-2026-1002",
    dmsEnquiryDate: "14-08-2026",
    customer: "Priya Sharma",
    contactNo: "+91 87654 32109",
    city: "Delhi",
    model: "Swaraj 744 FE",
    variant: "Standard",
    colour: "Blue",
    invoiceAmount: "1,80,000",
    receivedAmount: "1,80,000",
    pendingAmount: "0",
    leadCreatedBy: "Sneha Patel",
    status: "paid",
  },
  {
    srNo: 3,
    quotationNo: "QT-2026-003",
    dmsEnquiryNo: "DMS-2026-1003",
    dmsEnquiryDate: "13-08-2026",
    customer: "Amit Singh",
    contactNo: "+91 76543 21098",
    city: "Pune",
    model: "Eicher 380",
    variant: "4x2 Base",
    colour: "White",
    invoiceAmount: "3,20,000",
    receivedAmount: "2,00,000",
    pendingAmount: "1,20,000",
    leadCreatedBy: "Vikram Reddy",
    status: "partial",
  },
  {
    srNo: 4,
    quotationNo: "QT-2026-004",
    dmsEnquiryNo: "DMS-2026-1004",
    dmsEnquiryDate: "12-08-2026",
    customer: "Sneha Reddy",
    contactNo: "+91 65432 10987",
    city: "Hyderabad",
    model: "John Deere 5050",
    variant: "4x4 Premium",
    colour: "Green",
    invoiceAmount: "4,50,000",
    receivedAmount: "3,00,000",
    pendingAmount: "1,50,000",
    leadCreatedBy: "Rahul Verma",
    status: "partial",
  },
  {
    srNo: 5,
    quotationNo: "QT-2026-005",
    dmsEnquiryNo: "DMS-2026-1005",
    dmsEnquiryDate: "11-08-2026",
    customer: "Vikram Singh",
    contactNo: "+91 54321 09876",
    city: "Chandigarh",
    model: "New Holland 3630",
    variant: "Deluxe",
    colour: "Yellow",
    invoiceAmount: "2,80,000",
    receivedAmount: "2,80,000",
    pendingAmount: "0",
    leadCreatedBy: "Priya Singh",
    status: "paid",
  },
  {
    srNo: 6,
    quotationNo: "QT-2026-006",
    dmsEnquiryNo: "DMS-2026-1006",
    dmsEnquiryDate: "10-08-2026",
    customer: "Meena Gupta",
    contactNo: "+91 43210 98765",
    city: "Jaipur",
    model: "Mahindra 275 DI",
    variant: "4x4 Standard",
    colour: "Orange",
    invoiceAmount: "1,50,000",
    receivedAmount: "50,000",
    pendingAmount: "1,00,000",
    leadCreatedBy: "Amit Sharma",
    status: "pending",
  },
];

// ─── HELPER FUNCTIONS ──────────────────────────────────────────────────────

const getStatusColor = (status: string = "") => {
  const colors: Record<string, { bg: string; text: string; dot: string }> = {
    paid: {
      bg: "bg-green-100 dark:bg-green-900/30",
      text: "text-green-700 dark:text-green-400",
      dot: "bg-green-500",
    },
    partial: {
      bg: "bg-yellow-100 dark:bg-yellow-900/30",
      text: "text-yellow-700 dark:text-yellow-400",
      dot: "bg-yellow-500",
    },
    pending: {
      bg: "bg-red-100 dark:bg-red-900/30",
      text: "text-red-700 dark:text-red-400",
      dot: "bg-red-500",
    },
    overdue: {
      bg: "bg-orange-100 dark:bg-orange-900/30",
      text: "text-orange-700 dark:text-orange-400",
      dot: "bg-orange-500",
    },
  };
  return colors[status] || colors.pending;
};

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────

export default function LeadBuilder({
  data = sampleLeadData,
  onView,
  onEdit,
  onDelete,
  onAdd,
  onExport,
  onFilter,
  title = "Lead Builder",
  showExport = true,
  showAdd = true,
  showFilters = true,
  rowsPerPage = 10,
}: LeadBuilderProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(rowsPerPage);
  const [search, setSearch] = useState("");
  const [showFilterBar, setShowFilterBar] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const handleRefresh = () => {
    console.log("Refreshing data...");
  };

  // Filter and Pagination Logic
  const filteredData = data.filter((item) => {
    const searchLower = search.toLowerCase();
    const matchesSearch =
      item.customer.toLowerCase().includes(searchLower) ||
      item.quotationNo.toLowerCase().includes(searchLower) ||
      item.dmsEnquiryNo.toLowerCase().includes(searchLower) ||
      item.city.toLowerCase().includes(searchLower) ||
      item.model.toLowerCase().includes(searchLower) ||
      item.leadCreatedBy.toLowerCase().includes(searchLower);

    const matchesStatus = statusFilter === "all" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  // Calculate totals
  const totals = currentItems.reduce(
    (acc, row) => {
      const invoice = parseFloat(row.invoiceAmount.replace(/,/g, ""));
      const received = parseFloat(row.receivedAmount.replace(/,/g, ""));
      const pending = parseFloat(row.pendingAmount.replace(/,/g, ""));
      return {
        invoiceAmount: acc.invoiceAmount + (isNaN(invoice) ? 0 : invoice),
        receivedAmount: acc.receivedAmount + (isNaN(received) ? 0 : received),
        pendingAmount: acc.pendingAmount + (isNaN(pending) ? 0 : pending),
      };
    },
    { invoiceAmount: 0, receivedAmount: 0, pendingAmount: 0 }
  );

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            Lead Builder Report
          </h1>
     
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
         

          <button
            title="Export Excel"
            className="flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm transition hover:bg-emerald-50"
          >
            <FaFileExcel className="h-8 w-8 text-emerald-600" />
          </button>

          <button
            title="Export PDF"
            className="flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm transition hover:bg-red-50"
          >
            <FaFilePdf className="h-8 w-8 text-red-600" />
          </button>

          <button
            title="Refresh"
            onClick={handleRefresh}
            className="flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm transition hover:bg-gray-100"
          >
            <ArrowPathIcon className="h-5 w-5 text-gray-600" />
          </button>

     
        </div>
      </div>

      {/* Search */}
      <div className="relative w-full max-w-md">
        <MagnifyingGlassIcon className="absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search by customer, quotation, model..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="dark:border-dark-500 dark:bg-dark-800 w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-4 pl-10 text-sm outline-none"
        />
      </div>

      {/* Filter Bar */}
      {showFilterBar && (
        <div className="dark:bg-dark-700 dark:border-dark-500 animate-in fade-in slide-in-from-top-2 rounded-xl border border-gray-200 bg-white p-4 transition-all duration-150">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="partial">Partial</option>
                <option value="pending">Pending</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
            <button
              onClick={() => onFilter?.({ status: statusFilter })}
              className="mt-6 rounded-lg bg-primary-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-600"
            >
              Apply Filter
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="dark:bg-dark-800 dark:border-dark-700 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <Table className="w-full min-w-[1600px]">
            <THead className="dark:bg-dark-700/60 dark:border-dark-600 border-b border-gray-200 bg-gray-100">
              <Tr>
                <Th className="w-12 text-center text-[11px]">SR No.</Th>
                <Th className="text-[11px]">Quotation No</Th>
                <Th className="text-[11px]">DMS Enquiry No</Th>
                <Th className="text-[11px]">DMS Enquiry Date</Th>
                <Th className="text-[11px]">Customer</Th>
                <Th className="text-[11px]">Contact No.</Th>
                <Th className="text-[11px]">City</Th>
                <Th className="text-[11px]">Model</Th>
                <Th className="text-[11px]">Variant</Th>
                <Th className="text-[11px]">Colour</Th>
                <Th className="text-right text-[11px]">Invoice Amount</Th>
                <Th className="text-right text-[11px]">Received Amount</Th>
                <Th className="text-right text-[11px]">Pending Amount</Th>
                <Th className="text-[11px]">Lead Created By</Th>
               
              </Tr>
            </THead>

            <TBody className="dark:divide-dark-700 divide-y divide-gray-200">
              {currentItems.map((item, index) => {
                const statusInfo = item.status || "pending";
                const statusColors = getStatusColor(statusInfo);
                return (
                  <Tr
                    key={index}
                    className="dark:hover:bg-dark-700/40 align-middle transition-colors hover:bg-gray-50/30"
                  >
                    <Td className="py-3 text-center text-[12px] font-medium text-gray-500">
                      {indexOfFirstItem + index + 1}
                    </Td>
                    <Td className="py-3 text-[12px] font-medium text-primary-600 dark:text-primary-400">
                      {item.quotationNo}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.dmsEnquiryNo}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.dmsEnquiryDate}
                    </Td>
                    <Td className="py-3 text-[12px] font-medium text-gray-900 dark:text-white">
                      {item.customer}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.contactNo}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.city}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.model}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.variant}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      <div className="flex items-center gap-2">
                        {item.colour && (
                          <span
                            className="inline-block h-3 w-3 rounded-full border border-gray-300 dark:border-gray-600"
                            style={{ backgroundColor: item.colour.toLowerCase() }}
                          />
                        )}
                        {item.colour}
                      </div>
                    </Td>
                    <Td className="py-3 text-right text-[12px] font-medium text-gray-900 dark:text-white">
                      ₹{item.invoiceAmount}
                    </Td>
                    <Td className="py-3 text-right text-[12px] font-medium text-green-600 dark:text-green-400">
                      ₹{item.receivedAmount}
                    </Td>
                    <Td className="py-3 text-right text-[12px] font-medium">
                      {item.pendingAmount !== "0" ? (
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${statusColors.bg} ${statusColors.text}`}
                        >
                          ₹{item.pendingAmount}
                        </span>
                      ) : (
                        <span className="text-green-600 dark:text-green-400">
                          ₹0
                        </span>
                      )}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.leadCreatedBy}
                    </Td>
                  
                  
                  </Tr>
                );
              })}
              {currentItems.length === 0 && (
                <Tr>
                  <Td
                    colSpan={14}
                    className="py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    No lead records found
                  </Td>
                </Tr>
              )}
            </TBody>
          </Table>
        </div>

        {/* Footer */}
        {totalItems > 0 && (
          <div className="dark:border-dark-700 dark:bg-dark-800 flex flex-col gap-4 rounded-b-xl border-t border-gray-200 bg-white px-4 py-4 md:flex-row md:items-center">
            <div className="order-1 flex flex-wrap items-center gap-3 text-xs text-gray-500 md:w-1/3 md:justify-start dark:text-gray-400">
              <span>
                Showing {indexOfFirstItem + 1} to{" "}
                {Math.min(indexOfLastItem, totalItems)} of {totalItems} entries
              </span>
            
           
            </div>

            <div className="order-2 flex items-center justify-center gap-2 text-sm text-gray-600 md:w-1/3 md:justify-center dark:text-gray-400">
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

            <div className="order-3 flex justify-center md:w-1/3 md:justify-end">
              <div className="dark:border-dark-700 dark:bg-dark-800 inline-flex items-center space-x-1 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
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
                  )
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
          </div>
        )}
      </div>
    </div>
  );
}