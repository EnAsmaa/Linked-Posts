
import { createContext, useState } from "react";
import { getUserData } from "../Services/AuthServices";
import { useQuery } from "@tanstack/react-query";

export const UserContext = createContext();

export default function UserContextProvider({ children }) {
  const [isLogin, setIsLogin] = useState(
    localStorage.getItem("token") !== null
  );


  const {data:userData}= useQuery({
    queryKey:['userData'],
    queryFn:getUserData,
    enabled:isLogin
  })

  return (
    <UserContext.Provider value={{ isLogin, setIsLogin,userData }}>
      {children}
    </UserContext.Provider>
  );
}
