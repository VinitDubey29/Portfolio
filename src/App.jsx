import { useState } from 'react'
import Navbar from "./component/navbar"
import { Link } from "react-router-dom"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./component/home"
import Login from "./component/login"
import About from "./component/about"
import Education from "./component/education"
import Projects from "./component/projects"
import Skills from "./component/skill"
import Contact from "./component/contact"
import Achievements from "./component/achievements"


function App() {




const router = createBrowserRouter([{
      path:"/",
      element:<Login/>
    },
    {
     path:"/home",
      element:<><Navbar/><Home/> </>
    },
    {
        path:"/about",
      element:<><Navbar/><About/></>
    },
    {
        path:"/education",
      element:<><Navbar/><Education/></>
    },
    {
        path:"/project",
      element:<><Navbar/><Projects/></>
    },
    {
        path:"/skill",
      element:<><Navbar/><Skills/></>
    },
    {
        path:"/contact",
      element:<><Navbar/><Contact/></>
    },
     {
        path:"/achievements",
      element:<><Navbar/><Achievements/></>
    }

])




  return (
  <>
  <RouterProvider router={router}/>
       



 
   </>
  )
}

export default App