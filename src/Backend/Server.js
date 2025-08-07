import express from "express";
import cors from "cors";
import mysql from "mysql";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
dotenv.config();
const port = 4000;
const SECRET_KEY = process.env.SECRET_KEY;
console.log("Secret Key:", SECRET_KEY);

const app = express();

app.use(express.json());
app.use(cors());
// MySQL connection --------------------------------------------------------
const connection = mysql.createConnection({
  host: "localhost",
  user: "pradyumna",
  password: "",
  database: "persondata",
});

connection.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Database connected successfully");
  }
});

// In /signup----------------------------------------------------------------------
app.post("/signup", async (req, res) => {
  const { username, email, number, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql =
      "INSERT INTO users(username, useremail, userphNumber, userpassword) VALUES (?, ?, ?, ?)";
    connection.query(
      sql,
      [username, email, number, hashedPassword],
      (err, result) => {
        if (err) {
          console.log("Error inserting data:", err);
          return res.json({ message: "Database insert failed" });
        }

        res.json({
          message: "User registered successfully",
          id: result.insertId,
        });
      }
    );
  } catch (error) {
    res.status(500).json({ message: "Hashing failed" });
  }
});

// In /login ------------------------------------------------------------------------
app.post("/login", (req, res) => {
  const { logInusername, logInemail, logInpassword } = req.body;

  const sql = "SELECT * FROM users WHERE username=? AND useremail=?";
  connection.query(sql, [logInusername, logInemail], async (err, result) => {
    if (err) {
      return console.log("Something went wrong with Database");
    }

    if (result.length === 0) {
      return res.json({ message: "User not found" });
    }

    const user = result[0];
    console.log(user);

    const match = await bcrypt.compare(logInpassword, user.userpassword);

    if (
      !match &&
      user.username !== logInusername &&
      user.useremail !== logInemail
    ) {
      return res.json({ message: "Incorrect password" });
    }
    const userToken = jwt.sign(
      { username: user.username, email: user.useremail },
      SECRET_KEY
    );

    res.json({
      message: "Login successful",
      token: userToken,
      username: user.username,
      email: user.useremail,
      number: user.userphNumber,
    });
  });
});

//Token varify ------------------------------------------------------------------
function varifytoken(req, res, next) {
  const autho = req.headers.authorization;
  const token = autho && autho.split(" ")[1];

  if (!token) {
    return res.json({ message: "Token not provided" });
  }

  jwt.verify(token, SECRET_KEY, (err, decode) => {
    if (err) {
      return res.json({ message: "Token expired or invalid" });
    }

    req.user = decode;
    next();
  });
}

// get user id and set cart with same users is as the userid ------------------------------------
app.post("/cart", varifytoken, (req, res) => {
  const { cartTitle, cartDescription } = req.body;
  const { username, email } = req.user;
  const getcartSql = "SELECT id FROM users WHERE username=? AND useremail=?";
  connection.query(getcartSql, [username, email], (err, result) => {
    if (err) {
      return res.json({ message: "Somehng went wrong" });
    }
    if (result.length === 0) {
      return res.json({ message: "User not Found" });
    }
    const userCartid = result[0].id;

    const setCartSQl =
      "INSERT INTO cart(userId,title,description)VALUES (?,?,?)";

    connection.query(
      setCartSQl,
      [userCartid, cartTitle, cartDescription],
      (err, result) => {
        if (err) {
          return res.json({ message: "Insertion Error" });
        }
        return res.json({
          message: "Item added to cart",
          cartItemId: result.insertId,
        });
      }
    );
  });
});
app.get("/getcart", varifytoken, (req, res) => {
  const { username, email } = req.user;
  console.log("Decoded user from token:", req.user);

  const getuserData = "SELECT * FROM users WHERE username=? AND useremail=?";
  connection.query(getuserData, [username, email], (err, result) => {
    if (err) {
      console.log("Error while fetching user:", err);
      return res.json({ message: "Something went wrong while fetching user" });
    }

    if (result.length === 0) {
      console.log("User not found");
      return res.json({ message: "User not Found" });
    }

    const userId = result[0].id;
    console.log("User ID found:", userId);

    const getcartData = "SELECT * FROM cart WHERE userId=?";
    connection.query(getcartData, [userId], (err, cartresult) => {
      if (err) {
        console.log("Error while fetching cart:", err);
        return res.json({ message: "Error fetching cart data" });
      }

      if (cartresult.length === 0) {
        console.log("No cart items found for this user.");
        return res.json({ message: "Cart is empty", cart: [] });
      }

      console.log("Cart items fetched:", cartresult);
      return res.json({
        message: "Cart fetched successfully",
        cart: cartresult,
      });
    });
  });
});

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
