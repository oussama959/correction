import React, { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Login from "./Pages/login/Login";
import Register from "./Pages/register/Register";
import ForgetPassword from "./Pages/forget-password/ForgetPassword";
import HomePage from "./Pages/HomePage/HomePage";
import ChangePassword from "./Pages/ChangePassword/ChangePassword.jsx";

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          {/* <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> */}
          <Route path="/*" index={true} element={<HomePage />} />
          {/* <Route path="/forget-password" element={<ForgetPassword />} /> */}
          {/* <Route path="/change-password" element={<ChangePassword />} /> */}
        </Routes>
      </Router>
    </div>
  );
};

export default App;
