import * as React from "react";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom"; // 👈 import here
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { LogIn } from "./Login";
import { Util } from "../Backend/Util";
import axios from "axios";

export const Nav = () => {
  const navigate = useNavigate();
  const [signupOpen, setSignupOpen] = React.useState(false); // For Signup
  const [loginOpen, setLoginOpen] = React.useState(false); // For Login

  const handleLogin = () => {
    setLoginOpen(true);
    setSignupOpen(false);
  };
  const handelSignup = () => {
    setLoginOpen(false);
    setSignupOpen(true);
  };
  return (
    <>
      <nav id="nav_bar">
        <h1 className="text-3xl font-bold tracking-wide">
          User <sub>In</sub>
        </h1>
        <span id="menu_bar">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem className="flex gap-7.5">
                <NavigationMenuTrigger className="text">
                  Home
                </NavigationMenuTrigger>
                <NavigationMenuTrigger className="text">
                  About
                </NavigationMenuTrigger>
                <NavigationMenuTrigger className="text">
                  Service
                </NavigationMenuTrigger>
                <NavigationMenuTrigger className="text">
                  Blog
                </NavigationMenuTrigger>
                <NavigationMenuTrigger className="text">
                  Contact
                </NavigationMenuTrigger>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </span>
        <span id="btns">
          <Button
            variant="contained"
            color="success"
            onClick={() => handelSignup()}
            disabled={signupOpen}
          >
            SignUp
          </Button>
          <Button
            variant="outlined"
            color="error"
            onClick={() => handleLogin()}
            disabled={loginOpen}
          >
            Login
          </Button>
        </span>
      </nav>

      <main>
        {signupOpen && (
          <>
            <Signup />
          </>
        )}
        {loginOpen && (
          <>
            <LogIn />
          </>
        )}
      </main>
    </>
  );
};

export const Signup = () => {
  const navigate = useNavigate(); // 👈 initialize here

  const [formData, setFormData] = React.useState({
    username: "",
    email: "",
    number: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(Util() + "/signup", formData);
      console.log("Submitted data:", formData);
    } catch (error) {
      console.error("Error during signup:", error);
    }
  };

  return (
    <div className="signup">
      <h1 className="text-3xl underline underline-offset-8">Sign up</h1>
      <form onSubmit={handleSubmit}>
        <span>
          <input
            type="text"
            name="username"
            placeholder="Enter Your name"
            value={formData.username}
            onChange={handleChange}
          />
        </span>
        <span>
          <input
            type="email"
            name="email"
            placeholder="Enter Your email"
            value={formData.email}
            onChange={handleChange}
          />
        </span>
        <span>
          <input
            type="number"
            name="number"
            placeholder="Enter Your phone number"
            value={formData.number}
            onChange={handleChange}
          />
        </span>
        <span>
          <input
            type="password"
            name="password"
            placeholder="Enter a new password"
            value={formData.password}
            onChange={handleChange}
          />
        </span>
        <span>
          <Button type="submit" variant="contained" color="success">
            Submit
          </Button>
        </span>
      </form>
    </div>
  );
};
