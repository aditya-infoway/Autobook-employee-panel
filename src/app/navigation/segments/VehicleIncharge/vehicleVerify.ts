import { NavigationTree } from "@/@types/navigation";

export const vehicleVerify: NavigationTree = {
  id: "vehicleVerify",
  type: "collapse",
  path: "/vehicle-verify",
  title: "Vehicle Verify",
  icon: "vehicleVerify",

  childs: [
    {
      id: "vehicleVerify",
      type: "item",
      path: "/vehicle-verify/vehicleverify",
      title: "Vehicle Verify",
      icon: "dashboards",
    },
  ],
};