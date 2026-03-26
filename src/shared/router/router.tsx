import { createBrowserRouter } from "react-router-dom"
import AuthLayout from "../layout/AuthLayout"
import GuestLayout from "../layout/GuestLayout"
import LoginPage from "../../features/auth/LoginPage"
import MainLayout from "../layout/MainLayout"
import DepartmentPage from "../../features/department/DepartmentPage"
import PositionPage from "../../features/position/PositionPage"
import HolidayPage from "../../features/holiday/HolidayPage"
import EmployeePage from "../../features/employee/EmployeePage"


export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "/departments",
            element: <DepartmentPage/>,
          },
          {
            path: "/positions",
            element: <PositionPage/>
          },
          {
            path: "/holidays",
            element: <HolidayPage/>
          },
          {
            path: "/employees",
            element: <EmployeePage/>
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
      }
    ]
  }
])