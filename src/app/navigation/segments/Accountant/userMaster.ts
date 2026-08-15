import { NavigationTree } from "@/@types/navigation";

export const userMaster: NavigationTree = {
    id: "userMaster",
    type: "collapse", 
    path: "/user-master",
    title: "User Master",
    icon: "userMaster",
    childs: [
        {
            id: "userMaster.account",
            type: "item",
            path: "/user-master/account",
            title: "Create Account ",
            icon: "usermaster.list",
        },
     
    ],
};