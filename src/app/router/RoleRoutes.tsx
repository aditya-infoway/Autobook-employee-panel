import { useRoutes } from "react-router";
import { securityRoutes } from "./security";
import { SaleExecutiveRoutes } from "./saleExecutive";
import { SaleManagerRoutes } from "./saleManager";

export default function RoleRoutes() {
  const roleIdRaw = window.sessionStorage.getItem("roleId");
  const roleId = Number(roleIdRaw);

  const roleRoutes =
    roleId === 2
      ? SaleExecutiveRoutes
      : roleId === 4
        ? SaleManagerRoutes
        : roleId === 14
          ? securityRoutes
          : [];

  return useRoutes(roleRoutes);
}