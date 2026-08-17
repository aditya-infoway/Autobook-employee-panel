import { NavigationTree } from "@/@types/navigation";

export const dashboards: NavigationTree = {
  id: "hsrp-dashboards",
  type: "collapse",
  path: "/dashboards",
  title: "Dashboard",
  transKey: "nav.dashboards.dashboards",
  icon: "dashboards",

  childs: [
    {
      id: "hsrp-dashboard",
      type: "item",
      path: "/dashboards/dashboard",
      title: "Dashboard",
      transKey: "nav.dashboards.dashboards",
      icon: "dashboards",
    },
  ],
};