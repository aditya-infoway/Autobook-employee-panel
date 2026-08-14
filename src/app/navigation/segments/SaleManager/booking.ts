import { NavigationTree } from "@/@types/navigation";

export const booking: NavigationTree = {
  id: "booking",
  type: "collapse",
  path: "/booking",
  title: "Booking",
  icon: "booking",
  childs: [
    {
      id: "bookingbalance",
      type: "item",
      title: "Booking Balance",
      path: "/booking/bookingbalance",
    },
  ],
};