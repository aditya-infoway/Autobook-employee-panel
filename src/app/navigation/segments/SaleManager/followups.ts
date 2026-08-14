import { NavigationTree } from "@/@types/navigation";

export const followups: NavigationTree = {
  id: "followups",
  type: "collapse",
  path: "/followup",
  title: "FollowUps",
  icon: "followups",
  childs: [
    {
      id: "todayfollowups",
      type: "item",
      title: "Today Followups",
      path: "/followup/todayfollowups",
    },
  ],
};