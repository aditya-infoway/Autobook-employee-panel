import { NavigationTree } from "@/@types/navigation";

export const goodsControl: NavigationTree = {
    id: "goodsControl",
    type: "collapse", 
    path: "/goodscontrol",
    title: "Goods Control",
    icon: "goodsControl",
    childs: [
        {
            id: "goodsControl.inventory",
            type: "item",
            path: "/goodscontrol/inventory",
            title: "Inventory ",
            icon: "purchaseMaster.list",
        },
          {
            id: "goodsControl.allotedinventory",
            type: "item",
            path: "/goodscontrol/allotedinventory",
            title: "Alloted Inventory ",
            icon: "purchaseMaster.list",
        },
          {
            id: "goodsControl.soldoutstock",
            type: "item",
            path: "/goodscontrol/soldoutstock",
            title: "Sold Out Stock ",
            icon: "purchaseMaster.list",
        },
     
    ],
};