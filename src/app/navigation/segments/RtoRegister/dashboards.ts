import { NavigationTree } from "@/@types/navigation";

export const dashboards: NavigationTree = {
  id: "rto-register-dashboards",
  type: "collapse",
  path: "/dashboards",
  title: "Dashboard",
  transKey: "nav.dashboards.dashboards",
  icon: "dashboards",

  childs: [
    {
      id: "rto-register-dashboard",
      type: "item",
      path: "/dashboards/dashboard",
      title: "Dashboard",
      transKey: "nav.dashboards.dashboards",
      icon: "dashboards",
    },
  ],
};