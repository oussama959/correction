import React, { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Body from "./Components/BodySection/Body";
import Login from "./Pages/login/Login";
import Register from "./Pages/register/Register";
import ForgetPassword from "./Pages/forget-password/ForgetPassword";
import Dashboard from "./Pages/Dashboard/Dashboard";

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/*" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forget-password" element={<ForgetPassword />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
