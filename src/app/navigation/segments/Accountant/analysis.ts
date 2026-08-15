import { NavigationTree } from "@/@types/navigation";

export const analysis: NavigationTree = {
    id: "analysis",
    type: "collapse", 
    path: "/analysis",
    title: "Analysis",
    icon: "analysis",
    childs: [
        {
            id: "analysis.duepaymentreport",
            type: "item",
            path: "/analysis/duepaymentreport",
            title: "Due Payment Report",
            icon: "usermaster.list",
        },
         {
            id: "analysis.customertracking",
            type: "item",
            path: "/analysis/customertracking",
            title: "Customer Tracking",
            icon: "usermaster.list",
        },
         {
            id: "analysis.paymentregister",
            type: "item",
            path: "/analysis/paymentregister",
            title: "Payment Register",
            icon: "usermaster.list",
        },
    ],
};