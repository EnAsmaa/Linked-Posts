import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";

export default function AuthLayout() {
  return <>
          <Navbar/>
          <div className="flex min-h-screen bg-gray-100 justify-center items-center">
            <Outlet/>
          </div>
  </>
}
