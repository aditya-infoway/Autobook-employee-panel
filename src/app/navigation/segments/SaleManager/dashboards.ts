import { NavigationTree } from "@/@types/navigation";

export const dashboards: NavigationTree = {
  id: "sale-manager-dashboards",
  type: "collapse",
  path: "/dashboards",
  title: "Dashboard",
  transKey: "nav.dashboards.dashboards",
  icon: "dashboards",

  childs: [
    {
      id: "sale-manager-dashboard",
      type: "item",
      path: "/dashboards/dashboard",
      title: "Dashboard",
      transKey: "nav.dashboards.dashboards",
      icon: "dashboards",
    },
  ],
};