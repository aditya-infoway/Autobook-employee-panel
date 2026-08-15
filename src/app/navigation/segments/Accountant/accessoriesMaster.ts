import { NavigationTree } from "@/@types/navigation";

export const accessoriesMaster: NavigationTree = {
  id: "accessoriesMaster",
  type: "collapse",
  path: "/accessoriesmaster",
  title: "Accessories Master",
  icon: "accessoriesMaster",
  childs: [
    {
      id: "accessoriesMaster.accessoriesstockreport",
      type: "item",
      path: "/accessoriesmaster/accessoriesstockreport",
      title: "Acessories Stock",
      icon: "purchaseMaster.list",
    },
  ],
};
