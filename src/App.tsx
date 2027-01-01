import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./common/Layout";
import Home from "./pages/Home";

  const route= createBrowserRouter([
    {
      path: "/",
      element:<Layout/> ,
      children: [ // Outlet
        { index: true, element:<Home/>},
        { path: "home", element: <Home /> },
      
     
      
      ],
      
      
    } 
  ],{ basename: import.meta.env.BASE_URL },);
export default function App() {

 
  
  
  
  
  return <div className="min-h-screen  flex flex-col">

   <RouterProvider router={route}/>
          
{/* 
   <AuthInitialize/>
   <ToastContainer
   position='top-right'
   theme='light'
   autoClose={2000}
   draggable
   pauseOnHover
   /> */}
   </div>

}