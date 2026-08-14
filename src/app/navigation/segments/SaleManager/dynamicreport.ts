import { NavigationTree } from "@/@types/navigation";

export const dreport: NavigationTree = {
  id: "dreport",
  type: "collapse",
  path: "/dreport",
  title: "Dynamic Report",
  icon: "master.category",
  childs: [
    {
      id: "dynamicreport",
      type: "item",
      title: "Dynamic Report",
      path: "/dreport/dynamicreport",
    },
    
  ],
};