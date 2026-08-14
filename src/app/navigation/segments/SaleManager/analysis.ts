import { NavigationTree } from "@/@types/navigation";

export const analysis: NavigationTree = {
  id: "analysis",
  type: "collapse",
  path: "/analysis",
  title: "Analysis",
  icon: "analysis",
  childs: [
    {
      id: "feedbackactivity",
      type: "item",
      title: "FeedBack Activity",
      path: "/analysis/feedbackactivity",
    },
  ],
};