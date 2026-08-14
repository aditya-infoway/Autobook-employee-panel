import { NavigationTree } from "@/@types/navigation";

export const report: NavigationTree = {
    id: "report",
    type: "collapse", 
    path: "/report",
    title: "Report",
    icon: "report",
    childs: [
        {
            id: "report.enquirysource",
            type: "item",
            path: "/report/enquirysource",
            title: "Enquiry Source ",
            icon: "enquirysource.list",
        },
        {
            id: "report.enquirystatus",
            type: "item",
            path: "/report/enquirystatus",
            title: "Enquiry Status ",
            icon: "enquirystatus.list",
        },
         {
            id: "report.birthdayreport",
            type: "item",
            path: "/report/birthdayreport",
            title: "Birthday Report ",
            icon: "birthdayreport.list",
        },
    ],
};