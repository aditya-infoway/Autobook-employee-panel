import { NavigationTree } from "@/@types/navigation";

export const allot: NavigationTree = {
    id: "allot",
    type: "collapse", 
    path: "/allot",
    title: "Allot",
    icon: "allot",
    childs: [
        {
            id: "allot.accessoriesallot",
            type: "item",
            path: "/allot/accessoriesallot",
            title: "Acessories Allot",
            icon: "purchaseMaster.list",
        },
      
    ],
};