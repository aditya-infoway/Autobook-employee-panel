import { NavigationTree } from "@/@types/navigation";

export const register: NavigationTree = {
  id: "register",
  type: "collapse",
  path: "/register",
  title: "Register",
  icon: "register",
  childs: [
    {
      id: "rtoregister",
      type: "item",
      title: "RTO Register",
      path: "/register/rtoregister",
    },
  ],
};