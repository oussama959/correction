import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./body.css";
import Top from "../Header/Header";

import Footer from "../Footer/Footer";
import NotFound from "../../Dashboard/NotFound/NotFound";
import DashboardConjugaison from "../../Dashboard/Conjugaison/DashboardConjugaison";
import DashboardGrammaire from "../../Dashboard/Grammaire/DashboardGrammaire";
import DashboardOrthographe from "../../Dashboard/Orthographe/DashboardOrthographe";
import DashboardVocabulaire from "../../Dashboard/vocabulaire/DashboardVocabulaire";
import DashboardSupport from "../../Dashboard/Support/DashboardSupport";

const DashboardBody = () => {
  const [showListing, setShowListing] = useState(true);

  const toggleListing = () => {
    setShowListing(!showListing);
  };

  return (
    <div className="mainContent">
      <Top />
      <div className="bottom flex">
        <Routes>
          <Route
            index={true}
            path="/dashboard"
            element={<NotFound />}
            toggleListing={toggleListing}
          />
          <Route
            path="/dashboard/notfound"
            element={<NotFound />}
            toggleListing={toggleListing}
          />
          <Route
            path="/dashboard/conjugaison"
            element={<DashboardConjugaison toggleListing={toggleListing} />}
          />
          <Route
            path="/dashboard/grammaire"
            element={<DashboardGrammaire toggleListing={toggleListing} />}
          />
          <Route
            path="/dashboard/orthographe"
            element={<DashboardOrthographe toggleListing={toggleListing} />}
          />
          <Route
            path="/dashboard/vocabulaire"
            element={<DashboardVocabulaire toggleListing={toggleListing} />}
          />
          <Route
            path="/dashboard/support"
            element={<DashboardSupport toggleListing={toggleListing} />}
          />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardBody;
