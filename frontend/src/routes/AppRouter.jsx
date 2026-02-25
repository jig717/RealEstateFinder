import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "../Components/LoginPage";
import SignupPage from "../Components/Signup";
import { AdminSidebar } from "../Components/Taskdummay/AdminSidebar";
import { UserNavbar } from "../Components/Taskdummay/UserNavbar";
import { GetApiDemo } from "../Components/Taskdummay/GetApiDemo";
import { UseEffectDemo } from "../Components/Taskdummay/UseEffectdemo";



const router = createBrowserRouter([
    {path:'/', element:<LoginPage/>},
    {path:'/signup', element:<SignupPage/>},
    {
        path:'/admin',
        element:<AdminSidebar/>,
    },
    {
        path:'/user',
        element:<UserNavbar/>,
        children:[
            {path:'getapidemo', element:<GetApiDemo/>},
            {path:'useeffectdemo', element:<UseEffectDemo/>},
        ]
    },

]);

const AppRouter = () => {
    return <RouterProvider router={router} />;
};

export default AppRouter;
