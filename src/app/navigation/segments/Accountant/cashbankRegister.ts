import { NavigationTree } from "@/@types/navigation";

export const cashbankRegister: NavigationTree = {
    id: "cashbankRegister",
    type: "collapse", 
    path: "/cash-bankregister",
    title: "Cash/Bank Register",
    icon: "cashbankRegister",
    childs: [
        {
            id: "cashbankRegister.cashbook",
            type: "item",
            path: "/cash-bankregister/cashbook",
            title: "Cash Book",
            icon: "usermaster.list",
        },
        {
            id: "cashbankRegister.bankbook",
            type: "item",
            path: "/cash-bankregister/bankbook",
            title: "Bank Book",
            icon: "usermaster.list",
        },
     
    ],
};