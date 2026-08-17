import { NavigationTree } from "@/@types/navigation";

export const pending: NavigationTree = {
  id: "pending",
  type: "collapse",
  path: "/pending",
  title: "Pending",
  icon: "pending",
  childs: [
    {
      id: "hsrppending",
      type: "item",
      title: "HSRP Pending",
      path: "/pending/hsrppending",
    },
  ],
};