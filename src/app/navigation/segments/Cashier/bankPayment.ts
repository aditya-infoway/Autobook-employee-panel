import { NavigationTree } from "@/@types/navigation";

export const bankPayment: NavigationTree = {
  id: "bankPayment",
  type: "collapse",
  path: "/bank-payment",
  title: "Bank Payment",
  icon: "bankPayment",

  childs: [
    {
      id: "bankPayment",
      type: "item",
      path: "/bank-payment/bankpayment",
      title: "Bank Payment",
      icon: "dashboards",
    },
  ],
};