import { useState } from 'react'
import Navbar from "./component/navbar"
import { Link } from "react-router-dom"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./Component/home"
import Login from "./component/login"
import About from "./Component/about"
import Education from "./Component/education"
import Projects from "./Component/projects"
import Skills from "./Component/skill"
import Contact from "./Component/contact"
import Achievements from "./Component/achievements"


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