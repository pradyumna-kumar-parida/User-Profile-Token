import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Nav, Signup } from "./Frontend/SignUp";
import Routing from "./Frontend/Routing";
import { BrowserRouter } from "react-router-dom"; // ✅
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routing />
    </BrowserRouter>
    {/* <Cart/> */}
    {/* <Signup/> */}
  </StrictMode>
);
