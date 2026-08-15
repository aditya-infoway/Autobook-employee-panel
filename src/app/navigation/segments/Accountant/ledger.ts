import { NavigationTree } from "@/@types/navigation";

export const ledger: NavigationTree = {
    id: "ledger",
    type: "collapse", 
    path: "/ledger",
    title: "Ledger",
    icon: "ledger",
    childs: [
        {
            id: "ledger.ledgerreport",
            type: "item",
            path: "/ledger/ledgerreport",
            title: "Ledger Report",
            icon: "usermaster.list",
        },
    ],
};