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
  // Déclaration d'un état local dans le composant "Body" avec la valeur initiale "true"
  const [showListing, setShowListing] = useState(true);

  // Fonction qui permet de basculer la valeur de "showListing" entre "true" et "false"
  const toggleListing = () => {
    setShowListing(!showListing);
  };

  return (
    <div className="mainContent">
      <Top /> {}
      <div className="bottom flex">
        {/* Composant "Routes" qui permet de définir les routes des différentes pages de l'application */}
        <Routes>
          {/* Route pour la page d'accueil */}
          <Route path="/" element={<Listing />} />
          {/* Route pour la page de conjugaison avec le paramètre "toggleListing" */}
          <Route
            path="conjugaison"
            element={<Conjugaison toggleListing={toggleListing} />}
          />
          {/* Route pour la page de grammaire avec le paramètre "toggleListing" */}
          <Route
            path="/grammaire"
            element={<Grammaire toggleListing={toggleListing} />}
          />
          {/* Route pour la page d'orthographe avec le paramètre "toggleListing" */}
          <Route
            path="/orthographe"
            element={<Orthographe toggleListing={toggleListing} />}
          />
          {/* Route pour la page de vocabulaire avec le paramètre "toggleListing" */}
          <Route
            path="/vocabulaire"
            element={<Vocabulaire toggleListing={toggleListing} />}
          />
          {/* Route pour la page "À propos" avec le paramètre "toggleListing" */}
          <Route
            path="/aboutus"
            element={<AboutUS toggleListing={toggleListing} />}
          />
        </Routes>
      </div>
      <Footer /> {/* Composant "Footer" qui représente le pied de page de l'application */}
    </div>
  );
};

export default Body;
