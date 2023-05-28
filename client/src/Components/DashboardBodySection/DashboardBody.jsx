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
import Conjugaison from "../../Pages/Conjugaison/Conjugaison";
import Grammaire from "../../Pages/Grammaire/Grammaire";
import Orthographe from "../../Pages/Orthographe/Orthographe";
import Vocabulaire from "../../Pages/Vocabulaire/Vocabulaire";
import AboutUS from "../../Pages/AboutUS/AboutUS";
import Listing from "../../Pages/Correction/Listing";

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

          {/* CLIENT */}

          <Route path="/" element={<Listing />} />
          <Route
            path="conjugaison"
            element={<Conjugaison toggleListing={toggleListing} />}
          />
          <Route
            path="/grammaire"
            element={<Grammaire toggleListing={toggleListing} />}
          />
          <Route
            path="/orthographe"
            element={<Orthographe toggleListing={toggleListing} />}
          />
          <Route
            path="/vocabulaire"
            element={<Vocabulaire toggleListing={toggleListing} />}
          />
          <Route
            path="/aboutus"
            element={<AboutUS toggleListing={toggleListing} />}
          />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardBody;
