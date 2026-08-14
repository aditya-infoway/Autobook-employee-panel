import { NavigationTree } from "@/@types/navigation";

export const leadMaster: NavigationTree = {
    id: "leadMaster",
    type: "collapse", 
    path: "/lead-master",
    title: "Lead Master",
    icon: "leadMaster",
    childs: [
        {
            id: "leadMaster.leadbuilder",
            type: "item",
            path: "/lead-master/leadbuilder",
            title: "Lead Builder ",
            icon: "leadbuilder.list",
        },
        {
            id: "leadMaster.bookingrefund",
            type: "item",
            path: "/lead-master/bookingrefund",
            title: "Booking Refund",
            icon: "bookingrefund.list",
        },
          {
            id: "leadMaster.oldquoterecord",
            type: "item",
            path: "/lead-master/oldquoterecord",
            title: "Old Quote Record",
            icon: "oldquoterecord.list",
        },
          {
            id: "leadMaster.testdrive",
            type: "item",
            path: "/lead-master/testdrive",
            title: "Test Drive",
            icon: "testdrive.list",
        },
    ],
};