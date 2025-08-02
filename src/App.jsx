import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
//import { Delivery } from "./Components/Delivery";
//import { Foodslider } from "./Components/Foodslider";
//import { Footer } from "./Components/Footer";
//import { Header } from "./Components/Header";
//import { Hero } from "./Components/Hero";
import { OurFood } from "./Components/OurFood";
import AppLayout from "./Components/Applayout";
import { Home } from "./Components/Home";
import { AboutUs } from "./Components/AboutUs";
import { SignIn } from "./Components/Signin";

export const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/aboutus",
          element: <AboutUs />,
        },

        {
          path: "/ourfood",
          element: <OurFood />,
        },
        {
          path: "/signin",
          element: <SignIn />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
