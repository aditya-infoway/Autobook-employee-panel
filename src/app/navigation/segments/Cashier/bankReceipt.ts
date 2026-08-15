import { NavigationTree } from "@/@types/navigation";

export const bankReceipt: NavigationTree = {
  id: "bankReceipt",
  type: "collapse",
  path: "/bank-receipt",
  title: "Bank Receipt",
  icon: "bankPayment",

  childs: [
    {
      id: "bankReceipt",
      type: "item",
      path: "/bank-receipt/bankreceipt",
      title: "Bank Receipt",
      icon: "dashboards",
    },
  ],
};