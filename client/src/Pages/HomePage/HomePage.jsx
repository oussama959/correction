import React from "react";
import Body from "../../Components/BodySection/Body";
import Sidebar from "../../Components/SideBarSection/Sidebar";
import { useSelector } from "react-redux";

import { useTranslation } from "react-i18next";
import DashboardSideBar from "../../Components/DashboardSideBarSection/DashboardSideBar";
import DashboardBody from "../../Components/DashboardBodySection/DashboardBody";

import "../../app.css";
import { Navigate } from "react-router-dom";

function HomePage() {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  const { userInfo } = useSelector((state) => state.auth);

  return !userInfo ? (
    <Navigate to="/login" replace />
  ) : userInfo.isAdmin ? (
    <div dir={currentLanguage === "ar" ? "RTL" : "LTR"} className="container">
      <DashboardSideBar />
      <DashboardBody />
    </div>
  ) : (
    <div dir={currentLanguage === "ar" ? "RTL" : "LTR"} className="container">
      <Sidebar />
      <Body />
    </div>
  );
}

export default HomePage;
