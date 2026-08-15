import { bankPayment } from "./bankPayment";
import { bankReceipt } from "./bankReceipt";
import { cashPayment } from "./cashPayment";
import { cashReceipt } from "./cashReceipt";
import { dashboards } from "./dashboards";
import { leadMaster } from "./leadMaster";
import { logout } from "./logout";

export const CashierNavigation = [
  dashboards,
  leadMaster,
  cashPayment,
  bankPayment,
  cashReceipt,
  bankReceipt,
  logout,
];
