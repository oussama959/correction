import React from "react";
import Body from "../../Components/BodySection/Body";
import Sidebar from "../../Components/SideBarSection/Sidebar";
import "../../app.css";

import { useTranslation } from "react-i18next";
import DashboardSideBar from "../../Components/DashboardSideBarSection/DashboardSideBar";
import DashboardBody from "../../Components/DashboardBodySection/DashboardBody";

function Dashboard() {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  const isAdmin = false; // bch yjibha mel login

  return isAdmin ? (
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

export default Dashboard;
