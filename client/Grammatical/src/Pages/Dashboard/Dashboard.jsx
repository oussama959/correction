import React from "react";
import Body from "../../Components/BodySection/Body";
import Sidebar from "../../Components/SideBarSection/Sidebar";
import "../../app.css";

import { useTranslation } from "react-i18next";

function Dashboard() {
  const { t, i18n } = { useTranslation };
  let currentLanguage = "fr"; // mba3ed tjibha men local storeage ( ya3Ni kif tbdl language t7ot lcurrent language fi local storage)
  return (
    <div className="container">
      {currentLanguage === "ar" ? (
        <>
          <Body />
          <Sidebar />
        </>
      ) : (
        <>
          <Sidebar />
          <Body />
        </>
      )}
    </div>
  );
}

export default Dashboard;
