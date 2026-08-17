import React, { useState } from "react";
import {
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EllipsisHorizontalIcon,
  ArrowPathIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { FaFilePdf, FaFileExcel } from "react-icons/fa";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";
import { DatePicker } from "@/components/shared/form/Datepicker";
import { Button, Input } from "@/components/ui";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Fragment } from "react";

// ─── STATIC MOCK DATA ──────────────────────────────────────────────────────

const STATIC_HSRP_PENDING = [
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
    chassisNo: "CH-2026-001",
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
    chassisNo: "CH-2026-002",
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
    chassisNo: "CH-2026-003",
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
    chassisNo: "CH-2026-004",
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
    chassisNo: "CH-2026-005",
  },
];

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

export default function HSRPPending() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [showHSRPDrawer, setShowHSRPDrawer] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // ─── HSRP FORM STATE ──────────────────────────────────────────────────────

  const [hsrpForm, setHsrpForm] = useState({
    applicationNo: "",
    applicationDate: "",
    rtoRoadTaxReceiptNo: "",
    registrationNo: "",
    registrationDate: "",
  });

  // ─── HANDLERS ────────────────────────────────────────────────────────────

  const handleRefresh = () => {
    console.log("Refreshing data...");
  };

  const handleOpenHSRP = (item: any) => {
    setSelectedItem(item);
    setHsrpForm({
      applicationNo: "",
      applicationDate: "",
      rtoRoadTaxReceiptNo: "",
      registrationNo: "",
      registrationDate: "",
    });
    setShowHSRPDrawer(true);
  };

  const handleSaveHSRP = () => {
    console.log("HSRP Data saved:", hsrpForm);
    setShowHSRPDrawer(false);
  };

  // ─── FILTER & PAGINATION ──────────────────────────────────────────────────

  const filteredData = STATIC_HSRP_PENDING.filter((item) => {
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

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            HSRP Pending
          </h1>
          <p className="dark:text-dark-300 mt-1 text-sm text-gray-500">
            Manage all HSRP pending registrations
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
          <Table className="w-full min-w-[1400px]">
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
                <Th className="text-center text-[11px]">Chassis No</Th>
                <Th className="w-24 text-center text-[11px]">Action</Th>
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
                    <Td className="py-3 text-center text-[12px] font-mono text-gray-600 dark:text-gray-400">
                      {item.chassisNo}
                    </Td>
                     <Td className="py-3 text-center">
                      <button
                        onClick={() => handleOpenHSRP(item)}
                        className="inline-flex items-center gap-1 rounded bg-primary-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600"
                      >
                        <PlusIcon className="h-3.5 w-3.5" />
                        HSRP
                      </button>
                    </Td>
                  </Tr>
                ))
              ) : (
                <Tr>
                  <Td
                    colSpan={14}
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

      {/* HSRP Right Side Drawer */}
      <Transition appear show={showHSRPDrawer} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-[100]"
          onClose={() => setShowHSRPDrawer(false)}
        >
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-900/50 backdrop-blur transition-opacity dark:bg-black/40" />
          </TransitionChild>

          <TransitionChild
            as={Fragment}
            enter="ease-out transform-gpu transition-transform duration-200"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="ease-in transform-gpu transition-transform duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <DialogPanel className="dark:bg-dark-700 fixed top-0 right-0 flex h-full w-full max-w-md transform-gpu flex-col bg-white shadow-2xl transition-transform duration-200">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveHSRP();
                }}
                className="flex h-full flex-col"
              >
                <div className="bg-primary-600 flex items-center justify-between px-6 py-4 dark:bg-primary-700">
                  <h2 className="text-lg font-semibold text-white">
                    HSRP
                  </h2>
                  <button
                    onClick={() => setShowHSRPDrawer(false)}
                    type="button"
                    className="rounded-full p-1 text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                <div className="grow overflow-y-auto space-y-5 p-6">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Application No
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter application number"
                      value={hsrpForm.applicationNo}
                      onChange={(e) =>
                        setHsrpForm({
                          ...hsrpForm,
                          applicationNo: e.target.value,
                        })
                      }
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Application Date
                    </label>
                    <DatePicker
                      placeholder="Select application date"
                      value={hsrpForm.applicationDate}
                      onChange={(date: any) => {
                        setHsrpForm({
                          ...hsrpForm,
                          applicationDate: date,
                        });
                      }}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      RTO Road tax Receipt No
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter RTO road tax receipt number"
                      value={hsrpForm.rtoRoadTaxReceiptNo}
                      onChange={(e) =>
                        setHsrpForm({
                          ...hsrpForm,
                          rtoRoadTaxReceiptNo: e.target.value,
                        })
                      }
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Registration No
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter registration number"
                      value={hsrpForm.registrationNo}
                      onChange={(e) =>
                        setHsrpForm({
                          ...hsrpForm,
                          registrationNo: e.target.value,
                        })
                      }
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Registration Date
                    </label>
                    <DatePicker
                      placeholder="Select registration date"
                      value={hsrpForm.registrationDate}
                      onChange={(date: any) => {
                        setHsrpForm({
                          ...hsrpForm,
                          registrationDate: date,
                        });
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-gray-200 p-5 dark:border-gray-700">
                  <Button
                    variant="outlined"
                    color="neutral"
                    type="button"
                    onClick={() => setShowHSRPDrawer(false)}
                    className="h-10 w-1/2"
                  >
                    Cancel
                  </Button>
                  <Button color="primary" type="submit" className="h-10 w-1/2">
                    Save
                  </Button>
                </div>
              </form>
            </DialogPanel>
          </TransitionChild>
        </Dialog>
      </Transition>
    </div>
  );
}