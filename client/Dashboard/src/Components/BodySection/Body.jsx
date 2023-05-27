import React, { useState } from "react";
import { Route } from "react-router-dom";
import "./body.css";
import Top from "./TopSection/Top";

import Conjugaison from "../Pages/Conjugaison/Conjugaison";
import Grammaire from "../Pages/Grammaire/Grammaire";
import Orthographe from "../Pages/Orthographe/Orthographe";
import Vocabulaire from "../Pages/Vocabulaire/Vocabulaire";
import Listecomment from "../Pages/Listecomment/Listecomment";
import Notfound from "../Pages/Notfound/Notfound";
import Footer from "./footer/footer";

const Body = () => {
  const [showListing, setShowListing] = useState(true);

  const toggleListing = () => {
    setShowListing(!showListing);
  };

  return (
    <div className="mainContent h-screen w-full">
      <Top />
      <div>
        <Route
          path="/notfound"
          render={() => <Notfound toggleListing={toggleListing} />}
        />
        <Route
          path="/conjugaison"
          render={() => <Conjugaison toggleListing={toggleListing} />}
        />
        <Route
          path="/grammaire"
          render={() => <Grammaire toggleListing={toggleListing} />}
        />
        <Route
          path="/orthographe"
          render={() => <Orthographe toggleListing={toggleListing} />}
        />
        <Route
          path="/vocabulaire"
          render={() => <Vocabulaire toggleListing={toggleListing} />}
        />
        <Route
          path="/listecomment"
          render={() => <Listecomment toggleListing={toggleListing} />}
        />
      </div>
      <Footer className="absolute bottom-0 right-0" />
    </div>
  );
};

export default Body;
