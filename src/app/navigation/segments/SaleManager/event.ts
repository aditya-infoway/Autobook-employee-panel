import { NavigationTree } from "@/@types/navigation";

export const event: NavigationTree = {
  id: "event",
  type: "collapse",
  path: "/event",
  title: "Event Master",
  icon: "event",
  childs: [
    {
      id: "createevent",
      type: "item",
      title: "Create Event",
      path: "/event/createevent",
    },
  ],
};