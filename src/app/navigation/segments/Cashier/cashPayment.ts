import { NavigationTree } from "@/@types/navigation";

export const cashPayment: NavigationTree = {
  id: "cashPayment",
  type: "collapse",
  path: "/cash-payment",
  title: "Cash Payment",
  icon: "cashPayment",

  childs: [
    {
      id: "cashpayment",
      type: "item",
      path: "/cash-payment/cashpayment",
      title: "Cash Payment",
      icon: "dashboards",
    },
  ],
};