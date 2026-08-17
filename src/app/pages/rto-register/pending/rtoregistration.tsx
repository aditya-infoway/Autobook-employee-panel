import { Fragment, useState } from "react";
import {
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
  PencilSquareIcon,
  TrashIcon,
  ArrowPathIcon,
    EllipsisHorizontalIcon,
} from "@heroicons/react/24/outline";
import { FaFilePdf, FaFileExcel } from "react-icons/fa";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";
import { DatePicker } from "@/components/shared/form/Datepicker";
import { Button } from "@/components/ui";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
} from "@headlessui/react";


// ─── STATIC MOCK DATA ──────────────────────────────────────────────────────

const STATIC_RTO_REGISTRATION = [
  {
    id: 1,
    quotationNo: "Q/25-26/017/R1",
    dmsEnquiryNo: "DMS-2026-001",
    dmsEnquiryDate: "25 Jul 2026",
    customer: "Rohit Parab",
    contactNo: "9876543210",
    city: "Mumbai",
    model: "ACCESS 125",
    variant: "DISC RC ABS",
    colour: "Pearl Precious White",
    invoiceNo: "INV-001",
    invoiceDate: "24 Jul 2026",
    applicationNo: "APP-2026-001",
    applicationDate: "26 Jul 2026",
    chassisNo: "CH-2026-001",
    createdBy: "Admin",
    createdType: "Manual",
  },
  {
    id: 2,
    quotationNo: "Q/25-26/021/R1",
    dmsEnquiryNo: "DMS-2026-002",
    dmsEnquiryDate: "24 Jul 2026",
    customer: "Ankita Ghavanalkar",
    contactNo: "8765432109",
    city: "Pune",
    model: "BURGMAN STREET",
    variant: "STANDARD",
    colour: "Metallic Blue",
    invoiceNo: "INV-002",
    invoiceDate: "23 Jul 2026",
    applicationNo: "APP-2026-002",
    applicationDate: "25 Jul 2026",
    chassisNo: "CH-2026-002",
    createdBy: "Sales Executive",
    createdType: "Bulk Upload",
  },
  {
    id: 3,
    quotationNo: "Q/25-26/022/R2",
    dmsEnquiryNo: "DMS-2026-003",
    dmsEnquiryDate: "23 Jul 2026",
    customer: "Rakesh Naik",
    contactNo: "7654321098",
    city: "Bangalore",
    model: "GIXXER SF",
    variant: "SPORT",
    colour: "Metallic Red",
    invoiceNo: "INV-003",
    invoiceDate: "22 Jul 2026",
    applicationNo: "APP-2026-003",
    applicationDate: "24 Jul 2026",
    chassisNo: "CH-2026-003",
    createdBy: "Team Leader",
    createdType: "Manual",
  },
  {
    id: 4,
    quotationNo: "Q/25-26/026",
    dmsEnquiryNo: "DMS-2026-004",
    dmsEnquiryDate: "22 Jul 2026",
    customer: "Priya Singh",
    contactNo: "6543210987",
    city: "Delhi",
    model: "AVENIS",
    variant: "STANDARD",
    colour: "Pearl White",
    invoiceNo: "INV-004",
    invoiceDate: "21 Jul 2026",
    applicationNo: "APP-2026-004",
    applicationDate: "23 Jul 2026",
    chassisNo: "CH-2026-004",
    createdBy: "Marketing",
    createdType: "Manual",
  },
  {
    id: 5,
    quotationNo: "Q/25-26/034/R11",
    dmsEnquiryNo: "DMS-2026-005",
    dmsEnquiryDate: "21 Jul 2026",
    customer: "Vikram Reddy",
    contactNo: "5432109876",
    city: "Hyderabad",
    model: "ACCESS 125",
    variant: "DISC",
    colour: "Pearl Grace White",
    invoiceNo: "INV-005",
    invoiceDate: "20 Jul 2026",
    applicationNo: "APP-2026-005",
    applicationDate: "22 Jul 2026",
    chassisNo: "CH-2026-005",
    createdBy: "Sales Executive",
    createdType: "Bulk Upload",
  },
];

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

export default function RTORegistration() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [search, setSearch] = useState("");

  // ─── HANDLERS ────────────────────────────────────────────────────────────

  const handleRefresh = () => {
    console.log("Refreshing data...");
  };

  const handleView = (id: number) => {
    console.log(`Viewing record ${id}`);
  };

  const handleEdit = (id: number) => {
    console.log(`Editing record ${id}`);
  };

  const handleDelete = (id: number) => {
    alert(`Delete record ${id}`);
  };

  // ─── FILTER & PAGINATION ──────────────────────────────────────────────────

  const filteredData = STATIC_RTO_REGISTRATION.filter((item) => {
    const searchLower = search.toLowerCase();
    return (
      item.quotationNo.toLowerCase().includes(searchLower) ||
      item.dmsEnquiryNo.toLowerCase().includes(searchLower) ||
      item.customer.toLowerCase().includes(searchLower) ||
      item.contactNo.includes(search) ||
      item.model.toLowerCase().includes(searchLower) ||
      item.chassisNo.toLowerCase().includes(searchLower)
    );
  });

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  // ─── CREATED TYPE COLOR HELPER ──────────────────────────────────────────

  const getCreatedTypeColor = (type: string) => {
    const typeColors: Record<string, string> = {
      "Manual": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      "Bulk Upload": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    };
    return typeColors[type] || "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400";
  };

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            Registration Pending
          </h1>
          <p className="dark:text-dark-300 mt-1 text-sm text-gray-500">
            Manage all RTO registrations
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
         

          <button
            title="Export Excel"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-emerald-50 dark:border-gray-700 dark:bg-gray-800"
          >
            <FaFileExcel className="h-6 w-6 text-emerald-600" />
          </button>

          <button
            title="Export PDF"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-red-50 dark:border-gray-700 dark:bg-gray-800"
          >
            <FaFilePdf className="h-6 w-6 text-red-600" />
          </button>

          <button
            title="Refresh"
            onClick={handleRefresh}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800"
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
          placeholder="Search by Quotation, DMS Enquiry, Customer, Contact, Model, Chassis..."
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
                <Th className="w-12 text-center text-[11px]">SR NO</Th>
                
                <Th className="text-center text-[11px]">Quotation No</Th>
                <Th className="text-center text-[11px]">DMS Enquiry No</Th>
                <Th className="text-center text-[11px]">DMS Enquiry Date</Th>
                <Th className="text-center text-[11px]">Customer</Th>
                <Th className="text-center text-[11px]">Contact No.</Th>
                <Th className="text-center text-[11px]">City</Th>
                <Th className="text-center text-[11px]">Model</Th>
                <Th className="text-center text-[11px]">Variant</Th>
                <Th className="text-center text-[11px]">Colour</Th>
                <Th className="text-center text-[11px]">Invoice No</Th>
                <Th className="text-center text-[11px]">Invoice Date</Th>
                <Th className="text-center text-[11px]">Application No</Th>
                <Th className="text-center text-[11px]">Application Date</Th>
                <Th className="text-center text-[11px]">Chassis No</Th>
                <Th className="text-center text-[11px]">Created By</Th>
                <Th className="text-center text-[11px]">Created Type</Th>
                <Th className="w-20 text-center text-[11px]">Action</Th>
              </Tr>
            </THead>

            <TBody className="dark:divide-dark-700 divide-y divide-gray-200">
              {currentItems.length > 0 ? (
                currentItems.map((item, index) => (
                  <Tr
                    key={item.id}
                    className="dark:hover:bg-dark-700/40 align-middle transition-colors hover:bg-gray-50/30"
                  >
                    <Td className="py-3 text-center text-[12px] font-medium text-gray-500">
                      {indexOfFirstItem + index + 1}
                    </Td>
                   
                    <Td className="py-3 text-center text-[12px] font-medium text-gray-700 dark:text-gray-300">
                      {item.quotationNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.dmsEnquiryNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.dmsEnquiryDate}
                    </Td>
                    <Td className="py-3 text-center text-[12px] font-medium text-gray-800 dark:text-gray-200">
                      {item.customer}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.contactNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.city}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.model}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.variant}
                    </Td>
                    <Td className="py-3 text-center">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="inline-block h-3 w-3 rounded-full border border-gray-300 dark:border-gray-600"
                          style={{ backgroundColor: item.colour.toLowerCase().replace(/ /g, '') }}
                        />
                        <span className="text-[12px] text-gray-600 dark:text-gray-400">
                          {item.colour}
                        </span>
                      </span>
                    </Td>
                    <Td className="py-3 text-center text-[12px] font-medium text-gray-700 dark:text-gray-300">
                      {item.invoiceNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.invoiceDate}
                    </Td>
                    <Td className="py-3 text-center text-[12px] font-medium text-gray-700 dark:text-gray-300">
                      {item.applicationNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.applicationDate}
                    </Td>
                    <Td className="py-3 text-center text-[12px] font-mono text-gray-600 dark:text-gray-400">
                      {item.chassisNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.createdBy}
                    </Td>
                    <Td className="py-3 text-center">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${getCreatedTypeColor(item.createdType)}`}
                      >
                        {item.createdType}
                      </span>
                    </Td>
                    <Td className="py-3 text-center">
  <Menu as="div" className="relative inline-block text-left">
    <MenuButton className="dark:hover:bg-dark-600 dark:text-dark-200 inline-flex size-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100">
      <EllipsisHorizontalIcon className="size-5" />
    </MenuButton>
    <Transition
      as={Fragment}
      enter="transition ease-out duration-100"
      enterFrom="transform opacity-0 scale-95"
      enterTo="transform opacity-100 scale-100"
      leave="transition ease-in duration-75"
      leaveFrom="transform opacity-100 scale-100"
      leaveTo="transform opacity-0 scale-95"
    >
      <MenuItems
        anchor="bottom end"
        className="dark:bg-dark-800 dark:ring-dark-500 dark:border-dark-500 z-[100] w-36 rounded-lg border border-gray-100 bg-white p-1 shadow-lg ring-1 ring-black/5 [--anchor-gap:4px] focus:outline-none"
      >
        <MenuItem>
          {({ active }) => (
            <button
              type="button"
              onClick={() => handleView(item.id)}
              className={`${
                active
                  ? "dark:bg-dark-600 text-primary-600 bg-gray-50 dark:text-white"
                  : "dark:text-dark-200 text-gray-700"
              } flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium`}
            >
              <EyeIcon className="size-4" />
              View
            </button>
          )}
        </MenuItem>
        <MenuItem>
          {({ active }) => (
            <button
              type="button"
              onClick={() => handleEdit(item.id)}
              className={`${
                active
                  ? "dark:bg-dark-600 text-primary-600 bg-gray-50 dark:text-white"
                  : "dark:text-dark-200 text-gray-700"
              } flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium`}
            >
              <PencilSquareIcon className="size-4" />
              Edit
            </button>
          )}
        </MenuItem>
        <MenuItem>
          {({ active }) => (
            <button
              type="button"
              onClick={() => handleDelete(item.id)}
              className={`${
                active
                  ? "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                  : "dark:text-dark-200 text-gray-700"
              } flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium`}
            >
              <TrashIcon className="size-4" />
              Delete
            </button>
          )}
        </MenuItem>
      </MenuItems>
    </Transition>
  </Menu>
</Td>
                  </Tr>
                ))
              ) : (
                <Tr>
                  <Td
                    colSpan={18}
                    className="py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    No data available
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