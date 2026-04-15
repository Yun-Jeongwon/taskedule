import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import RequestList from "./components/RequestList";
import ReceivedRequestList from "./components/ReceivedRequestList";
import CreateRequest from "./components/CreateRequest";
import RequestDetail from "./components/RequestDetail";
import ReceivedRequestDetail from "./components/ReceivedRequestDetail";
import RecommendedDepartments from "./components/RecommendedDepartments";
import PMAssignment from "./components/PMAssignment";
import EmployeeResponse from "./components/EmployeeResponse";
import ActiveProjects from "./components/ActiveProjects";
import ProjectDetail from "./components/ProjectDetail";
import Calendar from "./components/Calendar";
import History from "./components/History";
import HistoryDetail from "./components/HistoryDetail";
import Admin from "./components/Admin";
import UserManagement from "./components/UserManagement";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "projects", Component: ActiveProjects },
      { path: "requests", Component: RequestList },
      { path: "received", Component: ReceivedRequestList },
      { path: "requests/new", Component: CreateRequest },
      { path: "requests/:id", Component: RequestDetail },
      { path: "received/:id", Component: ReceivedRequestDetail },
      { path: "requests/:id/matching", Component: RecommendedDepartments },
      { path: "requests/:id/assign", Component: PMAssignment },
      { path: "requests/:id/response", Component: EmployeeResponse },
      { path: "projects/:id", Component: ProjectDetail },
      { path: "calendar", Component: Calendar },
      { path: "history", Component: History },
      { path: "history/:id", Component: HistoryDetail },
      { path: "admin", Component: Admin },
      { path: "users", Component: UserManagement },
    ],
  },
]);
