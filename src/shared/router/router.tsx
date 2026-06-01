import { createBrowserRouter } from "react-router-dom"
import AuthLayout from "../layout/AuthLayout"
import GuestLayout from "../layout/GuestLayout"
import LoginPage from "../../features/auth/LoginPage"
import MainLayout from "../layout/MainLayout"
import DepartmentPage from "../../features/department/DepartmentPage"
import PositionPage from "../../features/position/PositionPage"
import HolidayPage from "../../features/holiday/HolidayPage"
import EmployeePage from "../../features/employee/EmployeePage"
import ContractPage from "../../features/contract/ContractPage"
import LeaveRequestPage from "../../features/leave_request/LeaveRequestPage"
import OvertimePage from "../../features/overtime/OvertimePage"
import AttendancePage from "../../features/attendance/AttendancePage"
import FaceRegister from "../../features/attendance/FaceRegister"
import CheckIn from "../../features/attendance/CheckIn"
import PayrollPage from "../../features/payroll/PayrollPage"
import LeaveRequestClientPage from "../../features/client/LeaveRequestClientPage"
import OvertimeClientPage from "../../features/client/OvertimeClientPage"


export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "/departments",
            element: <DepartmentPage />,
          },
          {
            path: "/positions",
            element: <PositionPage />
          },
          {
            path: "/holidays",
            element: <HolidayPage />
          },
          {
            path: "/employees",
            element: <EmployeePage />
          },
          {
            path: "/contracts",
            element: <ContractPage />
          },
          {
            path: "/leave-requests",
            element: <LeaveRequestPage />
          },
          {
            path: "/overtimes",
            element: <OvertimePage />
          },
          {
            path: "/attendances",
            element: <AttendancePage />
          },
          {
            path: "/payrolls",
            element: <PayrollPage />
          },
          {
            path: "/employees/leave-requests",
            element: <LeaveRequestClientPage />
          },
          {
            path: "/employees/overtimes",
            element: <OvertimeClientPage />
          }
        ]
      }
    ]
  },
  {
    element: <GuestLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />
      },
      {
        path: "/register-face",
        element: <FaceRegister />
      },
      {
        path: "/check-in",
        element: <CheckIn />
      }
    ]
  }
])