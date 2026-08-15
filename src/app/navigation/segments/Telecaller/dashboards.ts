import { NavigationTree } from "@/@types/navigation";

export const dashboards: NavigationTree = {
  id: "tele-caller-dashboards",
  type: "collapse",
  path: "/dashboards",
  title: "Dashboard",
  transKey: "nav.dashboards.dashboards",
  icon: "dashboards",

  childs: [
    {
      id: "tele-caller-dashboard",
      type: "item",
      path: "/dashboards/dashboard",
      title: "Dashboard",
      transKey: "nav.dashboards.dashboards",
      icon: "dashboards",
    },
  ],
};