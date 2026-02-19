import {
  Navbar as HeroNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@heroui/react";
import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { UserContext } from "../Context/AuthContext";
import { useQueryClient } from "@tanstack/react-query";
export default function Navbar() {
  const queryClient = useQueryClient();
  const { isLogin, setIsLogin} = useContext(UserContext);
  const navigate = useNavigate();
  function logOut() {
    localStorage.removeItem("token");
    setIsLogin(null);
    navigate("/login",{ replace: true });
    queryClient.removeQueries({queryKey:['userData']})
  }
  return (
    <>
      <HeroNavbar className="px-0 shadow-lg bg-gray-100">
        <NavbarBrand>
          <Link to={""} className="font-bold text-inherit">
            Linked Posts
          </Link>
        </NavbarBrand>
        {/* <NavbarContent className="hidden sm:flex gap-4" justify="center">
      </NavbarContent> */}
        <NavbarContent justify="end">
          {isLogin ? (
            <>
              <NavbarItem onClick={logOut} className="cursor-pointer">
                Logout
              </NavbarItem>
              <NavbarItem className="cursor-pointer">
                <NavLink to={"/profile"}>Profile</NavLink>
              </NavbarItem>
            </>
          ) : (
            <>
              <NavbarItem>
                <NavLink to={"/login"}>LogIn</NavLink>
              </NavbarItem>
              <NavbarItem>
                <NavLink to={"/signup"}>Sign Up</NavLink>
              </NavbarItem>
            </>
          )}
        </NavbarContent>
      </HeroNavbar>
    </>
  );
}
