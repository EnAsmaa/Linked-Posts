import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './Layouts/MainLayout'
import Profile from './Pages/ProfilePage'
import AuthLayout from './Layouts/AuthLayout'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
import FeedPage from './Pages/FeedPage'
import PostDetailsPage from './Pages/PostDetailsPage'
import NotFoundPage from './Pages/NotFoundPage'
import ProtectedRoute from './Layouts/ProtectedRoute'


const routs = createBrowserRouter([
  {path:'', element:<MainLayout/>,children:[
    {index:true,element:<ProtectedRoute><FeedPage/></ProtectedRoute>},
    {path:"profile",element:<ProtectedRoute><Profile/></ProtectedRoute>},
    {path:"post-details/:id",element:<ProtectedRoute><PostDetailsPage/></ProtectedRoute>},
    {path:'*',element:<NotFoundPage/>}
  ]},
  {path:'',element:<AuthLayout/>,children:[
    {
      path:"login",element:<Login/>
    },
    {
      path:"signup",element:<SignUp/>
    }
  ]},
  
])
export default function App() {
  return <>
        <RouterProvider router={routs}/>
  </>
}
