import { NavigationTree } from "@/@types/navigation";

export const purchaseInward: NavigationTree = {
  id: "purchaseInward",
  type: "collapse",
  path: "/purchase-inward",
  title: "Purchase Inward",
  icon: "purchaseInward",

  childs: [
    {
      id: "purchaseInward",
      type: "item",
      path: "/purchase-inward/purchaseregister",
      title: "Purchase Inward",
      icon: "dashboards",
    },
  ],
};