import { logout } from "../security/logout";
import { accessoriesMaster } from "./accessoriesMaster";
import { accountingMaster } from "./accountingMaster";
import { analysis } from "./analysis";
import { booking } from "./booking";
import { cashbankRegister } from "./cashbankRegister";
import { dashboards } from "./dashboards";
import { goodsControl } from "./goodsControl";
import { leadMaster } from "./leadMaster";
import { ledger } from "./ledger";
import { purchaseMaster } from "./purchaseMaster";
import { salesMaster } from "./salesMaster";
import { userMaster } from "./userMaster";

export const AccountantNavigation = [
  dashboards,
  userMaster,
  purchaseMaster,
  goodsControl,
  salesMaster,
  leadMaster,
  accessoriesMaster,
  accountingMaster,
  cashbankRegister,
  booking,
  ledger,
  analysis,
  logout,
];
