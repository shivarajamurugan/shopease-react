import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from './Router/Home'
import Cart from './Router/Cart'
import Products from './Router/Products'
import Item from './Router/Item'
import Login from './Router/Login'
import MainHome from './Router/MainHome'
import './App.css'
import Signup from './Router/Signup'


let Router = createBrowserRouter([
  {
    path: "/",
    element: <Home></Home>,
    children: [
      {
        index: true,
        element: <MainHome></MainHome>
      },
      {
        path: "/login",
        element: <Login></Login>
      },
      {
        path: "signup",
        element: <Signup></Signup>
      },
      {
        path: "/cart",
        element: <Cart></Cart>
      },
      {
        path: "/products",
        element: <Products></Products>,
        children: [
          {
            path: "/products/item",
            element: <Item></Item>
          }
        ]
      }

    ]
  }
])



const App = () => {
  return (
    <div>
      <RouterProvider router={Router}></RouterProvider>
    </div>
  )
}

export default App