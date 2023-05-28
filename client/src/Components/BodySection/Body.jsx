import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./body.css";
import Top from "../Header/Header";
import Listing from "../../Pages/Correction/Listing";
import Conjugaison from "../../Pages/Conjugaison/Conjugaison";
import Grammaire from "../../Pages/Grammaire/Grammaire";
import Orthographe from "../../Pages/Orthographe/Orthographe";
import Vocabulaire from "../../Pages/Vocabulaire/Vocabulaire";
import AboutUS from "../../Pages/AboutUS/AboutUS";
import Footer from "../Footer/Footer";

const Body = () => {
  const [showListing, setShowListing] = useState(true);

  const toggleListing = () => {
    setShowListing(!showListing);
  };

  return (
    <div className="mainContent">
      <Top />
      <div className="bottom flex">
        <Routes>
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

export default Body;
