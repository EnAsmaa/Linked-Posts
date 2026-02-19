import React, { useContext, useState } from 'react'
import { Navigate } from 'react-router-dom';
import { UserContext } from '../Context/AuthContext';

export default function ProtectedRoute({children}) {

    const {isLogin}= useContext(UserContext);
  return isLogin?children:<Navigate to={'/login'}/>
}
