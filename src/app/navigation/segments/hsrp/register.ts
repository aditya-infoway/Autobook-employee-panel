import { NavigationTree } from "@/@types/navigation";

export const register: NavigationTree = {
  id: "register",
  type: "collapse",
  path: "/register",
  title: "Register",
  icon: "register",
  childs: [
    {
      id: "hsrpregister",
      type: "item",
      title: "HSRP Register",
      path: "/register/hsrpregister",
    },
  ],
};