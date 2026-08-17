
import { NavigationTree } from "@/@types/navigation";

export const accessoriesMaster: NavigationTree = {
   id: "accessoriesMaster",
    type: "collapse", 
    path: "/accessoriesmaster",
    title: "Accessories Master",
    icon: "accessoriesMaster",
    childs: [
    {
      id: "accessoriesMaster.accessoriesitem",
      type: "item",
      path: "/accessoriesmaster/accessoriesitem",
      title: "Accessories Item",
      transKey: "Accessories Item",
      icon: "accessoriesitem", 
    },
   
    {
      id: "accessoriesMaster.purchaseaccessories",
      type: "item",
      path: "/accessoriesmaster/purchaseaccessories",
      title: "Purchase Accessories",
      icon: "purchaseaccessories", 
    },
    {
      id: "accessoriesMaster.accessoriesstockreport",
      type: "item",
      path: "/accessoriesmaster/accessoriesstockreport",
      title: "Accessories Stock Report ",
      icon: "accessoriesstockreport ", 
    },
  ],
};
