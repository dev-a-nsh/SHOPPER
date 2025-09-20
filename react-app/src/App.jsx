import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./Pages/LoginPage.jsx";
import ProductsPage from "./Pages/Products.jsx";
import CartPage from "./Pages/Cart.jsx";

function App() {
  const [mainUser, setMainUser] = useState(""); // username
  const [userId, setUserId] = useState("");     // MongoDB _id

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<LoginPage setMainUser={setMainUser} setUserId={setUserId} />}
        />
        <Route
          path="/product"
          element={<ProductsPage mainUser={mainUser} userId={userId} />}
        />
        <Route
          path="/cart"
          element={<CartPage mainUser={mainUser} userId={userId} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
