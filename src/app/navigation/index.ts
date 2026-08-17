import { securityNavigation } from "./segments/security";
import { salesExecutiveNavigation } from "./segments/SaleExecutive";
import { salesManagerNavigation } from "./segments/SaleManager";
import { teleCallerNavigation } from "./segments/Telecaller";
import { AccountantNavigation } from "./segments/Accountant";
import { CashierNavigation } from "./segments/Cashier";
import { VehicleInchargeNavigation } from "./segments/VehicleIncharge";
import { AccessoriesManagerNavigation } from "./segments/AccessoriesManager";
import { RtoRegisterNavigation } from "./segments/RtoRegister";
import { hsrpNavigation } from "./segments/hsrp";

export function useNavigation() {
  const roleId = Number(window.sessionStorage.getItem("roleId"));

  switch (roleId) {
    case 4:
      return salesExecutiveNavigation;

    case 2:
      return salesManagerNavigation;

    case 5:
      return teleCallerNavigation;

    case 6:
      return AccountantNavigation;

    case 7:
      return CashierNavigation;

    case 8:
      return VehicleInchargeNavigation;

    case 9:
      return AccessoriesManagerNavigation;

    case 10:
      return RtoRegisterNavigation;

    case 11:
      return hsrpNavigation;

    case 1:
      return securityNavigation;

    default:
      return [];
  }
}
