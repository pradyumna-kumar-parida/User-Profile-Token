import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Profile } from "./Cart";
import { Nav } from "./SignUp";

function Routing() {
  const location = useLocation();

  const hideNav = location.pathname === "/profile";

  return (
    <>
      {!hideNav && <Nav />}
      <Routes>
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}

export default Routing;
