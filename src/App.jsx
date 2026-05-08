import React from 'react'
import {
  createHashRouter,
  RouterProvider
} from "react-router-dom"

import Home from './Router/Home'
import Cart from './Router/Cart'
import Products from './Router/Products'
import Item from './Router/Item'
import Login from './Router/Login'
import MainHome from './Router/MainHome'
import Signup from './Router/Signup'

import './App.css'

let Router = createHashRouter([
  {
    path: "/",
    element: <Home />,
    children: [
      {
        index: true,
        element: <MainHome />
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/signup",
        element: <Signup />
      },
      {
        path: "/cart",
        element: <Cart />
      },
      {
        path: "/products",
        element: <Products />,
        children: [
          {
            path: "/products/item",
            element: <Item />
          }
        ]
      }
    ]
  }
])

const App = () => {
  return (
    <div>
      <RouterProvider router={Router} />
    </div>
  )
}

export default App