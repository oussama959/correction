import React from "react";
import "./header.css";
import { BiSearchAlt } from "react-icons/bi";

import userimage from "../../assets/userimage.png";
import Video from "../../assets/Video.mp4";
import france from "../../assets/france.png";
import saudiarabia from "../../assets/saudiarabia.png";
import uk from "../../assets/uk.png";
import germany from "../../assets/germany.png";
import spain from "../../assets/spain.png";

// Importation des hooks et des fonctions de bibliothèques tierces
import { useTranslation } from "react-i18next"; // Hook pour la traduction de texte
import { useSelector } from "react-redux"; // Hook pour accéder à l'état du magasin Redux

const Top = () => {
  // Initialisation du hook de traduction
  const { t, i18n } = useTranslation();

  // Utilisation du sélecteur pour accéder aux informations de l'utilisateur depuis le magasin Redux
  const { userInfo } = useSelector((state) => state.auth);

  return (
    <div className="topSection">
      <div className="headerSection flex">
        <div className="title">
          <h1>{t("welcome")}</h1>
          <p>
            {t("hello")} {userInfo.name}
          </p>
        </div>

        <div className="searchBar flex">
          <input type="text" placeholder={t("Search")} />
          <BiSearchAlt className="icon" />
        </div>

        <div className="userDiv flex">
          <div className="userImage" onClick={() => i18n.changeLanguage("fr")}>
            <img src={france} alt="User" />
          </div>
          <div className="userImage" onClick={() => i18n.changeLanguage("ar")}>
            <img src={saudiarabia} alt="User" />
          </div>

          <div className="userImage">
            <img
              src={uk}
              alt="User"
              onClick={() => i18n.changeLanguage("en")}
            />
          </div>
          <div className="userImage">
            <img src={germany} alt="User" />
          </div>
          <div className="userImage">
            <img src={spain} alt="User" />
          </div>
          <div className="userImage">
            <img src={userimage} alt="User" />
          </div>
        </div>
      </div>

      <div className="cardSection flex">
        <div className="rightCard flex">
          <h1>
            Découvrez <span>Grammatical</span>, le correcteur multilingue
            optimisé grâce à l'<span>IA</span>.
          </h1>
          <p>{t("TopParagraph")}</p>

          <div className="videoDiv">
            <video src={Video} autoPlay loop muted></video>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Top;
