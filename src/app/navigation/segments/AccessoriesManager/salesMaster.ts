import { NavigationTree } from "@/@types/navigation";

export const salesMaster: NavigationTree = {
    id: "salesMaster",
    type: "collapse", 
    path: "/sales-master",
    title: "Sales Master",
    icon: "salesMaster",
    childs: [
        {
            id: "salesMaster.accessoriessales",
            type: "item",
            path: "/sales-master/accessoriessales",
            title: "Acessories Sales",
            icon: "purchaseMaster.list",
        },
      
    ],
};