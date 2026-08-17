import React, { useState } from "react";
import {
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EllipsisHorizontalIcon,
  PencilSquareIcon,
  TrashIcon,
  ArrowPathIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";
import { FaFilePdf, FaFileExcel } from "react-icons/fa";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";
import { DatePicker } from "@/components/shared/form/Datepicker";
import { Button } from "@/components/ui";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
} from "@headlessui/react";

// ─── STATIC MOCK DATA ──────────────────────────────────────────────────────

const STATIC_HSRP_REGISTER = [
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
    chassisNo: "CH-2026-001",
    insurancePolicyNo: "INS-2026-001",
    nomineeName: "Sneha Parab",
    nomineeBOB: "SBI Bank",
    nomineeRelation: "Spouse",
    invoiceDate: "24 Jul 2026",
    invoiceNo: "INV-001",
    applicationDate: "26 Jul 2026",
    applicationNo: "APP-2026-001",
    applicationCreatedBy: "Admin",
    registrationDate: "28 Jul 2026",
    registrationNo: "MH-01-AB-1234",
    registrationCreatedBy: "RTO Officer",
    hsrpFixationDate: "30 Jul 2026",
    hsrpCreatedBy: "HSRP Team",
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
    chassisNo: "CH-2026-002",
    insurancePolicyNo: "INS-2026-002",
    nomineeName: "Rahul Ghavanalkar",
    nomineeBOB: "HDFC Bank",
    nomineeRelation: "Brother",
    invoiceDate: "23 Jul 2026",
    invoiceNo: "INV-002",
    applicationDate: "25 Jul 2026",
    applicationNo: "APP-2026-002",
    applicationCreatedBy: "Sales Executive",
    registrationDate: "27 Jul 2026",
    registrationNo: "MH-12-CD-5678",
    registrationCreatedBy: "RTO Officer",
    hsrpFixationDate: "29 Jul 2026",
    hsrpCreatedBy: "HSRP Team",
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
    chassisNo: "CH-2026-003",
    insurancePolicyNo: "INS-2026-003",
    nomineeName: "Meera Naik",
    nomineeBOB: "ICICI Bank",
    nomineeRelation: "Spouse",
    invoiceDate: "22 Jul 2026",
    invoiceNo: "INV-003",
    applicationDate: "24 Jul 2026",
    applicationNo: "APP-2026-003",
    applicationCreatedBy: "Team Leader",
    registrationDate: "26 Jul 2026",
    registrationNo: "KA-05-EF-9012",
    registrationCreatedBy: "RTO Officer",
    hsrpFixationDate: "28 Jul 2026",
    hsrpCreatedBy: "HSRP Team",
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
    chassisNo: "CH-2026-004",
    insurancePolicyNo: "INS-2026-004",
    nomineeName: "Amit Singh",
    nomineeBOB: "Axis Bank",
    nomineeRelation: "Spouse",
    invoiceDate: "21 Jul 2026",
    invoiceNo: "INV-004",
    applicationDate: "23 Jul 2026",
    applicationNo: "APP-2026-004",
    applicationCreatedBy: "Marketing",
    registrationDate: "25 Jul 2026",
    registrationNo: "DL-09-GH-3456",
    registrationCreatedBy: "RTO Officer",
    hsrpFixationDate: "27 Jul 2026",
    hsrpCreatedBy: "HSRP Team",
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
    chassisNo: "CH-2026-005",
    insurancePolicyNo: "INS-2026-005",
    nomineeName: "Lakshmi Reddy",
    nomineeBOB: "Canara Bank",
    nomineeRelation: "Mother",
    invoiceDate: "20 Jul 2026",
    invoiceNo: "INV-005",
    applicationDate: "22 Jul 2026",
    applicationNo: "APP-2026-005",
    applicationCreatedBy: "Sales Executive",
    registrationDate: "24 Jul 2026",
    registrationNo: "TS-09-IJ-7890",
    registrationCreatedBy: "RTO Officer",
    hsrpFixationDate: "26 Jul 2026",
    hsrpCreatedBy: "HSRP Team",
  },
];

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

export default function HSRPRegister() {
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

  const filteredData = STATIC_HSRP_REGISTER.filter((item) => {
    const searchLower = search.toLowerCase();
    return (
      item.quotationNo.toLowerCase().includes(searchLower) ||
      item.dmsEnquiryNo.toLowerCase().includes(searchLower) ||
      item.customer.toLowerCase().includes(searchLower) ||
      item.contactNo.includes(search) ||
      item.model.toLowerCase().includes(searchLower) ||
      item.chassisNo.toLowerCase().includes(searchLower) ||
      item.registrationNo.toLowerCase().includes(searchLower)
    );
  });

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            HSRP Register
          </h1>
          <p className="dark:text-dark-300 mt-1 text-sm text-gray-500">
            Manage all HSRP registrations
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
         

          <button
            title="Export Excel"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm transition hover:bg-emerald-50 dark:border-gray-700 dark:bg-gray-800"
          >
            <FaFileExcel className="h-6 w-6 text-emerald-600" />
          </button>

          <button
            title="Export PDF"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm transition hover:bg-red-50 dark:border-gray-700 dark:bg-gray-800"
          >
            <FaFilePdf className="h-6 w-6 text-red-600" />
          </button>

          <button
            title="Refresh"
            onClick={handleRefresh}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800"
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
          placeholder="Search by Quotation, DMS Enquiry, Customer, Contact, Model, Chassis, Registration No..."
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
          <Table className="w-full min-w-[2200px]">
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
                <Th className="text-center text-[11px]">Chassis No</Th>
                <Th className="text-center text-[11px]">Insurance Policy No</Th>
                <Th className="text-center text-[11px]">Nominee Name</Th>
                <Th className="text-center text-[11px]">Nominee BOB</Th>
                <Th className="text-center text-[11px]">Nominee Relation</Th>
                <Th className="text-center text-[11px]">Invoice Date</Th>
                <Th className="text-center text-[11px]">Invoice No</Th>
                <Th className="text-center text-[11px]">Application Date</Th>
                <Th className="text-center text-[11px]">Application No</Th>
                <Th className="text-center text-[11px]">Application Created by</Th>
                <Th className="text-center text-[11px]">Registration Date</Th>
                <Th className="text-center text-[11px]">Registration No</Th>
                <Th className="text-center text-[11px]">Registration Created by</Th>
                <Th className="text-center text-[11px]">HSRP Fixation Date</Th>
                <Th className="text-center text-[11px]">HSRP Created by</Th>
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
                    <Td className="py-3 text-center text-[12px] font-mono text-gray-600 dark:text-gray-400">
                      {item.chassisNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.insurancePolicyNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.nomineeName}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.nomineeBOB}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.nomineeRelation}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.invoiceDate}
                    </Td>
                    <Td className="py-3 text-center text-[12px] font-medium text-gray-700 dark:text-gray-300">
                      {item.invoiceNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.applicationDate}
                    </Td>
                    <Td className="py-3 text-center text-[12px] font-medium text-gray-700 dark:text-gray-300">
                      {item.applicationNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.applicationCreatedBy}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.registrationDate}
                    </Td>
                    <Td className="py-3 text-center text-[12px] font-medium text-gray-700 dark:text-gray-300">
                      {item.registrationNo}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.registrationCreatedBy}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.hsrpFixationDate}
                    </Td>
                    <Td className="py-3 text-center text-[12px] text-gray-600 dark:text-gray-400">
                      {item.hsrpCreatedBy}
                    </Td>
                  </Tr>
                ))
              ) : (
                <Tr>
                  <Td
                    colSpan={25}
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