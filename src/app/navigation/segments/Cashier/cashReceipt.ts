import { NavigationTree } from "@/@types/navigation";

export const cashReceipt: NavigationTree = {
  id: "cashReceipt",
  type: "collapse",
  path: "/cash-receipt",
  title: "Cash Receipt",
  icon: "cashPayment",

  childs: [
    {
      id: "cashReceipt",
      type: "item",
      path: "/cash-receipt/cashreceipt",
      title: "Cash Receipt",
      icon: "dashboards",
    },
  ],
};