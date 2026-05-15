import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { Registration } from "./pages/Registration";
import { Dashboard } from "./pages/Dashboard";
import { CreateRFQ } from "./pages/CreateRFQ";
import { Chat } from "./pages/Chat";
import { Contract } from "./pages/Contract";
import { Orders } from "./pages/Orders";
import { Payment } from "./pages/Payment";
import { AdminPanel } from "./pages/AdminPanel";
import { Login } from "./pages/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/register",
    Component: Registration,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/rfq/create",
    Component: CreateRFQ,
  },
  {
    path: "/chat/:id?",
    Component: Chat,
  },
  {
    path: "/contract/:id",
    Component: Contract,
  },
  {
    path: "/orders",
    Component: Orders,
  },
  {
    path: "/payment",
    Component: Payment,
  },
  {
    path: "/admin",
    Component: AdminPanel,
  },
]);
