import { memo } from "react";
import { useRoutes } from "react-router-dom";
import Home from "./pages/home/home";
import About from "./pages/about/about";

const App = () => {
  return useRoutes([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/about",
      element: <About />,
    },
  ]);
};

export default memo(App);
