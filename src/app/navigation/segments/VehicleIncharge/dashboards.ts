import { NavigationTree } from "@/@types/navigation";

export const dashboards: NavigationTree = {
  id: "vehicle-incharge-dashboards",
  type: "collapse",
  path: "/dashboards",
  title: "Dashboard",
  icon: "dashboards",

  childs: [
    {
      id: "dashboard",
      type: "item",
      path: "/dashboards/dashboard",
      title: "Dashboard",
      transKey: "nav.dashboards.dashboards",
      icon: "dashboards",
    },
  ],
};