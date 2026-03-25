import { createBrowserRouter } from "react-router-dom"
import AuthLayout from "../layout/AuthLayout"
import GuestLayout from "../layout/GuestLayout"
import LoginPage from "../../features/auth/LoginPage"
import MainLayout from "../layout/MainLayout"
import DepartmentPage from "../../features/department/DepartmentPage"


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