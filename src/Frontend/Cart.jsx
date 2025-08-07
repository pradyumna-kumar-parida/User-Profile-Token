import React, { useState } from "react";
import Button from "@mui/material/Button";
import axios from "axios";
import { Util } from "../Backend/Util";

export const Profile = () => {
  const name = localStorage.getItem("username");
  const email = localStorage.getItem("email");
  const number = localStorage.getItem("number");

  const [openCart, setopenCart] = useState(false);
  const [openviewCart, setopenviewCart] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handelCart = () => {
    setopenCart(true);
    setopenviewCart(false);
  };
  const handelviewcart = async () => {
    setopenviewCart(true);
    setopenCart(false);

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in first");
      return;
    }

    try {
      const response = await axios.get(Util() + "/getcart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.data;
      console.log(result);

      setCartItems(result); // Save fetched cart items to state
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  return (
    <>
      <div className="user">
        <h1>User-Profile</h1>
        <span>
          <h2>Name :{name}</h2>
          <h2>E-mail : {email}</h2>
          <h2>Phone-Number :{number}</h2>
        </span>
        <div>
          <Button
            variant="contained"
            color="secondary"
            type="submit"
            onClick={() => handelCart()}
            disabled={openCart}
          >
            Add to cart
          </Button>
          <Button
            variant="contained"
            color="info"
            type="submit"
            onClick={() => handelviewcart()}
          >
            view cart
          </Button>
        </div>
      </div>
      <main>
        {openCart && <Cart />}
        {openviewCart && <ViewCart cartItems={cartItems} />}
      </main>
    </>
  );
};

export function Cart() {
  const [formData, setFormData] = useState({
    cartTitle: "",
    cartDescription: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
    console.log("Cart Data:", formData);

    const token = localStorage.getItem("token");
    console.log("Token is: " + token);

    if (!token) {
      alert("Token not found. Please log in.");
      return;
    }

    try {
      const response = await axios.post(Util() + "/cart", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Cart-give response:", response.data);

      // Clear form if needed
      setFormData({ cartTitle: "", cartDescription: "" });
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  return (
    <div className="signup">
      <h1 className="text-3xl underline underline-offset-8">Cart-Section</h1>
      <form onSubmit={handleSubmit}>
        <span>
          <input
            type="text"
            name="cartTitle"
            placeholder="Enter Cart title"
            value={formData.cartTitle}
            onChange={handleChange}
          />
        </span>
        <span>
          <textarea
            name="cartDescription"
            placeholder="Enter Cart Details"
            value={formData.cartDescription}
            onChange={handleChange}
            rows={7}
          ></textarea>
        </span>
        <span>
          <Button variant="contained" color="secondary" type="submit">
            Add to cart
          </Button>
        </span>
      </form>
    </div>
  );
}
export const ViewCart = ({ cartItems }) => {
  const itemsArray = cartItems?.cart || [];

  return (
    <div className="cart_view">
      <h2>My-cart-Items</h2>
      <ul>
        {itemsArray.map((item, index) => (
          <li key={index}>
            <b>{item.title}</b> - <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
