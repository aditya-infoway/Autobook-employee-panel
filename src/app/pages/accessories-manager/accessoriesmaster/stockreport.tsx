import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  EyeIcon,
  ArrowLeftIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";
import { Button } from "@/components/ui";

// ─── STATIC MOCK DATA ──────────────────────────────────────────────────────

const STATIC_STOCK_DETAILS = {
  1: [
    {
      id: 1,
      model: "ACCESS 125",
      itemName: "Seat Cover",
      itemCode: "SC-001",
      hsn: "8714.99",
      unit: "PCS",
      group: "Seats",
      totalStock: 100,
      stock: 45,
    },
    {
      id: 2,
      model: "ACCESS 125",
      itemName: "Floor Mat",
      itemCode: "FM-002",
      hsn: "8708.99",
      unit: "PCS",
      group: "Floorings",
      totalStock: 200,
      stock: 120,
    },
    {
      id: 3,
      model: "ACCESS 125",
      itemName: "Side Mirror",
      itemCode: "SM-003",
      hsn: "7009.10",
      unit: "SET",
      group: "Mirrors",
      totalStock: 50,
      stock: 12,
    },
  ],
  2: [
    {
      id: 4,
      model: "AVENIS",
      itemName: "Mudguard Set",
      itemCode: "MS-004",
      hsn: "8712.00",
      unit: "SET",
      group: "Body Parts",
      totalStock: 80,
      stock: 30,
    },
    {
      id: 5,
      model: "AVENIS",
      itemName: "Handle Grip",
      itemCode: "HG-005",
      hsn: "8714.99",
      unit: "SET",
      group: "Controls",
      totalStock: 150,
      stock: 90,
    },
  ],
  3: [],
  4: [
    {
      id: 6,
      model: "BURGMAN STREET",
      itemName: "Leg Guard",
      itemCode: "LG-006",
      hsn: "8714.10",
      unit: "PCS",
      group: "Safety",
      totalStock: 60,
      stock: 20,
    },
    {
      id: 7,
      model: "BURGMAN STREET",
      itemName: "Headlight Assembly",
      itemCode: "HA-007",
      hsn: "8512.20",
      unit: "PCS",
      group: "Lighting",
      totalStock: 40,
      stock: 8,
    },
  ],
};

// ─── STOCK DETAILS DATA ──────────────────────────────────────────────────────

const STATIC_STOCK_HISTORY = {
  1: [
    {
      id: 1,
      inwordDate: "26-02-2026",
      type: "-",
      tax: "5%",
      pPrice: "400",
      sPrice: "500",
      currentSPrice: "525",
      stock: "1",
    },
    {
      id: 2,
      inwordDate: "25-02-2026",
      type: "Purchase",
      tax: "5%",
      pPrice: "380",
      sPrice: "490",
      currentSPrice: "515",
      stock: "2",
    },
    {
      id: 3,
      inwordDate: "24-02-2026",
      type: "Sale",
      tax: "5%",
      pPrice: "390",
      sPrice: "495",
      currentSPrice: "520",
      stock: "1",
    },
  ],
  2: [
    {
      id: 1,
      inwordDate: "26-02-2026",
      type: "-",
      tax: "5%",
      pPrice: "450",
      sPrice: "550",
      currentSPrice: "575",
      stock: "2",
    },
  ],
  4: [
    {
      id: 1,
      inwordDate: "26-02-2026",
      type: "-",
      tax: "5%",
      pPrice: "350",
      sPrice: "450",
      currentSPrice: "475",
      stock: "1",
    },
  ],
};

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

export default function StockReport() {
  const navigate = useNavigate();
  const { id } = useParams();
  const modelId = Number(id) as keyof typeof STATIC_STOCK_DETAILS;

  const [showDrawer, setShowDrawer] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const handleBack = () => {
    navigate(-1);
  };

  const handleViewStock = (item: any) => {
    setSelectedItem(item);
    setShowDrawer(true);
  };

  const stockData = STATIC_STOCK_DETAILS[modelId] || [];

  const getStockHistory = (itemId: number) => {
    return STATIC_STOCK_HISTORY[modelId as keyof typeof STATIC_STOCK_HISTORY]?.filter(
      (entry) => entry.id === itemId
    ) || [];
  };

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Page Header with Back Button */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            Accessories Stock Report
          </h1>
        </div>

        <button
          onClick={handleBack}
          className="inline-flex h-9 items-center gap-2 cursor-pointer rounded-md border border-gray-200 bg-primary-600 px-4 shadow-sm transition hover:bg-primary-700 dark:border-gray-700 dark:bg-primary-800 dark:hover:bg-primary-700"
        >
          <ArrowLeftIcon className="h-5 w-5 text-white dark:text-white" />
          <span className="text-sm font-medium text-white dark:text-white">
            Back
          </span>
        </button>
      </div>

      {/* Table */}
      <div className="dark:bg-dark-800 dark:border-dark-700 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <Table className="w-full min-w-[1000px]">
            <THead className="dark:bg-dark-700/60 dark:border-dark-600 border-b border-gray-200 bg-gray-100">
              <Tr>
                <Th className="w-12 text-center text-[11px]">Sr No.</Th>
                <Th className="text-[11px]">Model</Th>
                <Th className="text-[11px]">Item Name</Th>
                <Th className="text-[11px]">Item Code</Th>
                <Th className="text-[11px]">HSN</Th>
                <Th className="text-[11px]">Unit</Th>
                <Th className="text-[11px]">Group</Th>
                <Th className="text-center text-[11px]">Total Stock</Th>
                <Th className="text-center text-[11px]">Stock</Th>
              </Tr>
            </THead>

            <TBody className="dark:divide-dark-700 divide-y divide-gray-200">
              {stockData.length > 0 ? (
                stockData.map((item, index) => (
                  <Tr
                    key={item.id}
                    className="dark:hover:bg-dark-700/40 align-middle transition-colors hover:bg-gray-50/30"
                  >
                    <Td className="py-3 text-center text-[12px] font-medium text-gray-500">
                      {index + 1}
                    </Td>
                    <Td className="py-3 text-[12px] font-medium text-gray-900 dark:text-white">
                      {item.model}
                    </Td>
                    <Td className="py-3 text-[12px] font-medium text-gray-900 dark:text-white">
                      {item.itemName}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.itemCode}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.hsn}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.unit}
                    </Td>
                    <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                      {item.group}
                    </Td>
                    <Td className="py-3 text-center text-[12px] font-semibold text-gray-900 dark:text-white">
                      {item.totalStock}
                    </Td>
                    <Td className="py-3 text-center">
                      <button
                        onClick={() => handleViewStock(item)}
                        className="inline-flex items-center gap-1 rounded border border-blue-500 px-2 py-1 text-[10px] font-medium text-blue-600 transition hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-900/20"
                      >
                        <EyeIcon className="h-3 w-3" />
                        View
                      </button>
                    </Td>
                  </Tr>
                ))
              ) : (
                <Tr>
                  <Td
                    colSpan={9}
                    className="py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    No stock found for this model
                  </Td>
                </Tr>
              )}
            </TBody>
          </Table>
        </div>
      </div>

      {/* Right Side Drawer */}
      {showDrawer && selectedItem && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setShowDrawer(false)}
          />

          {/* Drawer */}
          <div className="fixed top-0 right-0 z-50 h-full w-full max-w-4xl transform-gpu bg-white shadow-2xl transition-transform duration-300 ease-out dark:bg-gray-800">
            {/* Drawer Header */}
            <div className="bg-primary-600 flex items-center justify-between px-6 py-4 dark:bg-primary-700">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Stock Details - {selectedItem.itemName}
                </h2>
                <p className="text-sm text-white/80">
                  {selectedItem.model} - {selectedItem.itemCode}
                </p>
              </div>
              <button
                onClick={() => setShowDrawer(false)}
                className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="h-[calc(100%-80px)] overflow-y-auto p-6">
              {/* Stock Summary Cards */}
              <div className="mb-6 grid grid-cols-3 gap-4">
                <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Total Stock</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {selectedItem.totalStock}
                  </p>
                </div>
                <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Current Stock</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {selectedItem.stock}
                  </p>
                </div>
                <div className="rounded-lg bg-purple-50 p-4 dark:bg-purple-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Item Code</p>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    {selectedItem.itemCode}
                  </p>
                </div>
              </div>

              {/* Stock History Table */}
              <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                <Table className="w-full min-w-[700px]">
                  <THead className="dark:bg-dark-700/60 dark:border-dark-600 border-b border-gray-200 bg-gray-100">
                    <Tr>
                      <Th className="text-center text-[11px]">Sr No.</Th>
                      <Th className="text-center text-[11px]">Inword Date</Th>
                      <Th className="text-center text-[11px]">Type</Th>
                      <Th className="text-center text-[11px]">Tax</Th>
                      <Th className="text-center text-[11px]">P.Price</Th>
                      <Th className="text-center text-[11px]">S.Price</Th>
                      <Th className="text-center text-[11px]">Current S.Price</Th>
                      <Th className="text-center text-[11px]">Stock</Th>
                    </Tr>
                  </THead>

                  <TBody className="dark:divide-dark-700 divide-y divide-gray-200">
                    {getStockHistory(selectedItem.id).length > 0 ? (
                      getStockHistory(selectedItem.id).map((entry, index) => (
                        <Tr
                          key={entry.id}
                          className="dark:hover:bg-dark-700/40 align-middle transition-colors hover:bg-gray-50/30"
                        >
                          <Td className="py-3 text-center text-[12px] font-medium text-gray-500">
                            {index + 1}
                          </Td>
                          <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                            {entry.inwordDate}
                          </Td>
                          <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                            {entry.type}
                          </Td>
                          <Td className="py-3 text-center text-[12px] text-gray-700 dark:text-gray-300">
                            {entry.tax}
                          </Td>
                          <Td className="py-3 text-center text-[12px] font-medium text-gray-900 dark:text-white">
                            ₹{entry.pPrice}
                          </Td>
                          <Td className="py-3 text-center text-[12px] font-medium text-gray-900 dark:text-white">
                            ₹{entry.sPrice}
                          </Td>
                          <Td className="py-3 text-center text-[12px] font-medium text-emerald-600 dark:text-emerald-400">
                            ₹{entry.currentSPrice}
                          </Td>
                          <Td className="py-3 text-center text-[12px] font-medium text-blue-600 dark:text-blue-400">
                            {entry.stock}
                          </Td>
                        </Tr>
                      ))
                    ) : (
                      <Tr>
                        <Td
                          colSpan={8}
                          className="py-12 text-center text-gray-400 dark:text-gray-500"
                        >
                          No stock history found
                        </Td>
                      </Tr>
                    )}
                  </TBody>
                </Table>
              </div>

              {/* Drawer Footer */}
              <div className="mt-6 flex justify-end border-t border-gray-200 pt-4 dark:border-gray-700">
                <Button
                  color="primary"
                  onClick={() => setShowDrawer(false)}
                  className="min-w-[100px]"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}