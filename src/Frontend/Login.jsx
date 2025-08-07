import * as React from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import { Util } from "../Backend/Util";
import { Profile } from "./Cart";
import { useNavigate } from "react-router-dom";

export const LogIn = () => {
  const [formData, setFormData] = React.useState({
    logInusername: "",
    logInemail: "",
    logInpassword: "",
  });

  const navigate = useNavigate();
  const [token, setToken] = React.useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await axios.post(Util() + "/login", formData);
    const result = await response.data;

    setToken(result.token);
    console.log("User Token:", result.username);
    localStorage.setItem("token", result.token);
    localStorage.setItem("username", result.username);
    localStorage.setItem("email", result.email);
    localStorage.setItem("number", result.number);

    // Show profile after 1.3 seconds
    setTimeout(() => {
      navigate("/profile");
    }, 1300);
  };

  return (
    <>
      <div className="signup">
        <h1 className="text-3xl underline underline-offset-8">Login</h1>
        <form onSubmit={handleSubmit}>
          <span>
            <input
              type="text"
              name="logInusername"
              placeholder="Enter Your name"
              value={formData.logInusername}
              onChange={handleChange}
            />
          </span>
          <span>
            <input
              type="email"
              name="logInemail"
              placeholder="Enter Your email"
              value={formData.logInemail}
              onChange={handleChange}
            />
          </span>
          <span>
            <input
              type="password"
              name="logInpassword"
              placeholder="Enter a new password"
              value={formData.logInpassword}
              onChange={handleChange}
            />
          </span>
          <span>
            <Button variant="outlined" color="error" type="submit">
              Login
            </Button>
          </span>
        </form>
      </div>
    </>
  );
};
