import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./body.css";
import Top from "../Header/Header";
import Footer from "../Footer/Footer";
import NotFound from "../../Dashboard/NotFound/NotFound";
import UserAdminPage from "../../Dashboard/UserAdmin/UserAdminPage";
import DashboardConjugaison from "../../Dashboard/Conjugaison/DashboardConjugaison";
import DashboardGrammaire from "../../Dashboard/Grammaire/DashboardGrammaire";
import DashboardOrthographe from "../../Dashboard/Orthographe/DashboardOrthographe";
import DashboardVocabulaire from "../../Dashboard/vocabulaire/DashboardVocabulaire";
import DashboardSupport from "../../Dashboard/Support/DashboardSupport";


const DashboardBody = () => {
  // Déclaration d'un état local dans le composant "DashboardBody" avec la valeur initiale "true"
  const [showListing, setShowListing] = useState(true);

  // Fonction qui permet de basculer la valeur de "showListing" entre "true" et "false"
  const toggleListing = () => {
    setShowListing(!showListing);
  };

  return (
    <div className="mainContent">
      <Top /> {/* Composant "Top" qui représente l'en-tête du tableau de bord */}
      <div className="bottom flex">
        {/* Composant "Routes" qui permet de définir les routes des différentes pages du tableau de bord */}
        <Routes>
          {/* Route pour la page d'administration de l'utilisateur avec le paramètre "toggleListing" */}
          <Route
            path="/dashboard/useradmin"
            element={<UserAdminPage />}
            toggleListing={toggleListing}
          />
          {/* Route par défaut du tableau de bord avec la page "NotFound" et le paramètre "toggleListing" */}
          <Route
            index={true}
            path="/dashboard"
            element={<NotFound />}
            toggleListing={toggleListing}
          />
          {/* Route pour la page "NotFound" du tableau de bord avec le paramètre "toggleListing" */}
          <Route
            path="/dashboard/notfound"
            element={<NotFound />}
            toggleListing={toggleListing}
          />
          {/* Route pour la page de conjugaison du tableau de bord avec le paramètre "toggleListing" */}
          <Route
            path="/dashboard/conjugaison"
            element={<DashboardConjugaison toggleListing={toggleListing} />}
          />
          {/* Route pour la page de grammaire du tableau de bord avec le paramètre "toggleListing" */}
          <Route
            path="/dashboard/grammaire"
            element={<DashboardGrammaire toggleListing={toggleListing} />}
          />
          {/* Route pour la page d'orthographe du tableau de bord avec le paramètre "toggleListing" */}
          <Route
            path="/dashboard/orthographe"
            element={<DashboardOrthographe toggleListing={toggleListing} />}
          />
          {/* Route pour la page de vocabulaire du tableau de bord avec le paramètre "toggleListing" */}
          <Route
            path="/dashboard/vocabulaire"
            element={<DashboardVocabulaire toggleListing={toggleListing} />}
          />
          {/* Route pour la page de support du tableau de bord avec le paramètre "toggleListing" */}
          <Route
            path="/dashboard/support"
            element={<DashboardSupport toggleListing={toggleListing} />}
          />
        </Routes>
      </div>
      <Footer /> {/* Composant "Footer" représente le pied de page du tableau de bord */}
    </div>
  );
};

export default DashboardBody;
