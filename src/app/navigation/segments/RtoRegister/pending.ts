import { NavigationTree } from "@/@types/navigation";

export const pending: NavigationTree = {
  id: "pending",
  type: "collapse",
  path: "/pending",
  title: "Pending",
  icon: "pending",
  childs: [
    {
      id: "rtoregistration",
      type: "item",
      title: "RTO Registration",
      path: "/pending/rtoregistration",
    },
  ],
};