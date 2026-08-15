import { NavigationTree } from "@/@types/navigation";

export const vehicleIncharge: NavigationTree = {
  id: "vehicleIncharge",
  type: "collapse",
  path: "/alloted-vehicle",
  title: "Alloted Vehicle",
  icon: "vehicleIncharge",

  childs: [
    {
      id: "vehicleIncharge",
      type: "item",
      path: "/alloted-vehicle/vehicleincharge",
      title: "Alloted Vehicle",
      icon: "dashboards",
    },
  ],
};