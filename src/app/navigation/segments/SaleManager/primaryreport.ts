import { NavigationTree } from "@/@types/navigation";

export const preport: NavigationTree = {
  id: "preport",
  type: "collapse",
  path: "/preport",
  title: "Primary Report",
  icon: "PrimaryReport",
  childs: [
    {
      id: "primaryreport",
      type: "item",
      title: "Primary Report",
      path: "/preport/primaryreport",
    },
  ],
};