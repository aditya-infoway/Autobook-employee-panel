import { useRoutes } from "react-router";
import type { RouteObject } from "react-router";
import { securityRoutes } from "./security";
import { SaleExecutiveRoutes } from "./saleExecutive";
import { SaleManagerRoutes } from "./saleManager";
import { teleCallerRoutes } from "./teleCaller";
import { AccountantRoutes } from "./Accountant";
import { CashierRoutes } from "./Cashier";
import { VehicleInchargeRoutes } from "./VehicleIncharge";
import { AccessoriesManagerRoutes } from "./accessoriesManager";
import { RtoRegisterRoutes } from "./RtoRegister";
import { hsrpRoutes } from "./hsrp";

export default function RoleRoutes() {
  const roleIdRaw = window.sessionStorage.getItem("roleId");
  const roleId = Number(roleIdRaw);

  const roleRoutes: RouteObject[] =
    roleId === 4
      ? SaleManagerRoutes
      : roleId === 2
        ? SaleExecutiveRoutes
        : roleId === 5
          ? teleCallerRoutes
          : roleId === 6
            ? AccountantRoutes
            : roleId === 7
              ? CashierRoutes
              : roleId === 8
                ? VehicleInchargeRoutes
                : roleId === 9
                  ? AccessoriesManagerRoutes
                  : roleId === 10
                    ? RtoRegisterRoutes
                    : roleId === 11
                    ? hsrpRoutes
                    : roleId === 14
                      ? securityRoutes
                      : [];

  return useRoutes(roleRoutes);
}
