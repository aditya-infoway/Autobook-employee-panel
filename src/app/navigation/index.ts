import { securityNavigation } from "./segments/security";
import { salesExecutiveNavigation } from "./segments/SaleExecutive";
import { salesManagerNavigation } from "./segments/SaleManager";

export function useNavigation() {
  const roleId = Number(window.sessionStorage.getItem("roleId"));

  switch (roleId) {
    case 2:
      return salesExecutiveNavigation;

    case 4:
      return salesManagerNavigation;

    case 14:
      return securityNavigation;

    default:
      return [];
  }
}