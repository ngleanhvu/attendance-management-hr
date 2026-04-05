import './App.css'
import LoginPage from './features/auth/LoginPage'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <><LoginPage /><ToastContainer position="top-right" autoClose={3000} /></>
  )
}

export default App
