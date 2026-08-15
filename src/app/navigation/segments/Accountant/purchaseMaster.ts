import { NavigationTree } from "@/@types/navigation";

export const purchaseMaster: NavigationTree = {
    id: "purchaseMaster",
    type: "collapse", 
    path: "/purchase-master",
    title: "Purchase Master",
    icon: "purchaseMaster",
    childs: [
        {
            id: "purchaseMaster.purchaseregister",
            type: "item",
            path: "/purchase-master/purchaseregister",
            title: "Purchase Register ",
            icon: "purchaseMaster.list",
        },
          {
            id: "purchaseMaster.purchaseorder",
            type: "item",
            path: "/purchase-master/purchaseorder",
            title: "Purchase Order ",
            icon: "purchaseMaster.list",
        },
     
    ],
};