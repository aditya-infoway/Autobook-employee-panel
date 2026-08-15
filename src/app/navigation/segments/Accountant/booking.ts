import { NavigationTree } from "@/@types/navigation";

export const booking: NavigationTree = {
    id: "booking",
    type: "collapse", 
    path: "/booking",
    title: "Booking",
    icon: "booking",
    childs: [
        {
            id: "booking.bookingbalance",
            type: "item",
            path: "/booking/bookingbalance",
            title: "Booking Balance",
            icon: "usermaster.list",
        },
    ],
};