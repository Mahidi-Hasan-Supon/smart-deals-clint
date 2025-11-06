import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from './compunents/Layout/Layout.jsx';
import Home from './compunents/Home/Home.jsx';
import AllProduct from './compunents/AllProduct/AllProduct.jsx';
import AuthProvider from './context/AuthProvider.jsx';
import Login from './compunents/Login/Login.jsx';
import Register from './compunents/Register/Register.jsx';
import MyProducts from './compunents/MyProducts/MyProducts.jsx';
import MyBids from './compunents/MyBids/MyBids.jsx';
import ProductDetails from './compunents/ProductDetails/ProductDetails.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    children:[
      {
        index:true,
        Component:Home,
      },
      {
        path:'allproducts',
        Component:AllProduct,
      },
      {
        path:'login',
        Component:Login,
      },
      {
        path:'register',
        Component:Register,
      },
      {
        path:'myproducts',
        element:<MyProducts></MyProducts>,
      },
      {
        path:'mybids',
        element:<MyBids></MyBids>,
      },
      {
        path:'productdetails/:id',
        loader:({params})=>fetch(`http://localhost:3000/products/${params.id}`),
        element:<ProductDetails></ProductDetails>,
      },
      

    ]
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
     <RouterProvider router={router} />,
   </AuthProvider>
  </StrictMode>,
)
