import React from "react";
import { useState } from "react";
import "./sidebar.css";
import { Link } from "react-router-dom";
import LOGO from "../../assets/LOGO.png";
import { GiSilverBullet } from "react-icons/gi";
import { TbBrandGrammarly } from "react-icons/tb";
import { TbVocabulary } from "react-icons/tb";
import { BsTextIndentLeft, BsQuestionCircle } from "react-icons/bs";
import { FaInfoCircle } from "react-icons/fa";
import { MdModeNight, MdOutlineTextIncrease } from "react-icons/md";
import { FiLogOut } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import Modal from "react-modal";
import HELP from "../../assets/helpcenter.png";
import { createComment } from "../../api";

const Sidebar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [commentData, setCommentData] = useState({
    user: "Roukaya chelly",
    comment: null,
  });
  const [commentSent, setCommentSent] = useState(false);

  const handleDarkModeClick = () => {
    setDarkMode(!darkMode);
    const root = document.documentElement;
    if (darkMode) {
      root.style.setProperty("--h2FontSize", "#000");
      root.style.setProperty("--bgColor", "hsl(0, 0%, 18%)");
      root.style.setProperty("--blackColor", "#ffffff");
      root.style.setProperty("--textColor", "#ffffff");
    } else {
      root.style.setProperty("--bgColor", "hsl(220, 10%, 94%)");
      root.style.setProperty("--blackColor", "#000000");
      root.style.setProperty("--textColor", "hsl(240, 1%, 48%)");
    }
  };

  const { t } = useTranslation();
  const isRTL = t.language === "ar";
  

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSubmitComment = (event) => {
    event.preventDefault();
    if (commentData.user && commentData.comment) {
      createComment(commentData)
        .then((data) => {
          setCommentSent(true);
          setTimeout(() => {
            setCommentSent(false);
            setCommentData({ ...commentData, comment: null });
            setShowModal(false);
          }, 3000);
        })
        .catch((error) => {
          console.error(error);
          setCommentSent(false);
          setTimeout(() => {
            setCommentData({ ...commentData, comment: null });
            setShowModal(false);
          }, 3000);
        });
    }
  };

  const handleChange = (event) => {
    setCommentData({ ...commentData, [event.target.name]: event.target.value });
    console.log(commentData);
  };

  return (
    <div className={`sideBar grid ${isRTL ? "rtl" : "ltr"}`}>
      <div className="logoDiv flex">
        <img src={LOGO} alt="Logo" />
        <h2>Grammatical.</h2>
      </div>

      <div className="menuDiv">
        <h3 className="divTitle">{t("QuickMenu")}</h3>
        <ul className="menuLists grid">
          <li className="listItem">
            <Link to="/" className="menuLink flex">
              <MdOutlineTextIncrease className="icon" />
              <span className="smalltext">{t("Correction")}</span>
            </Link>
          </li>

          <li className="listItem">
            <Link to="/conjugaison" className="menuLink flex">
              <GiSilverBullet className="icon" />
              <span className="smalltext">{t("Conjugaison")}</span>
            </Link>
          </li>

          <li className="listItem">
            <Link to="/grammaire" className="menuLink flex">
              <TbBrandGrammarly className="icon" />
              <span className="smalltext">{t("Grammaire")}</span>
            </Link>
          </li>

          <li className="listItem">
            <Link to="/vocabulaire" className="menuLink flex">
              <TbVocabulary className="icon" />
              <span className="smalltext">{t("Vocabulaire")}</span>
            </Link>
          </li>

          <li className="listItem">
            <Link to="/orthographe" className="menuLink flex">
              <BsTextIndentLeft className="icon" />
              <span className="smalltext">{t("Orthographe")}</span>
            </Link>
          </li>
        </ul>
      </div>

      <div className="menuDiv">
        <h3 className="divTitle">{t("Settings")}</h3>
        <ul className="menuLists grid">
          <li className="listItem">
            <Link to="/aboutus" className="menuLink flex">
              <FaInfoCircle className="icon" />
              <span className="smalltext">{t("AboutUs")}</span>
            </Link>
          </li>

          <li className="listItem">
            <button className="menuLink flex" onClick={handleDarkModeClick}>
              <MdModeNight className="icon" />
              <span className="smalltext">{t("ModeSombre")}</span>
            </button>
          </li>

          <li className="listItem">
            <a herf="#" className="menuLink flex">
              <FiLogOut className="icon" />
              <span className="smalltext">{t("LogOut")}</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="sideBarCard">
        <BsQuestionCircle className="icon" />
        <div className="cardContent">
          <div className="circle1"></div>
          <div className="circle2"></div>
          <h3>{t("HelpCenter.Title")}</h3>
          <p>{t("HelpCenter.Paragraph")}</p>
          <button className="btn" onClick={handleOpenModal}>
            {t("HelpCenter.ButtonText")}
          </button>
          <Modal
            className="largemodel"
            isOpen={showModal}
            onRequestClose={handleCloseModal}
          >
            {commentSent ? (
              <div className="commentSentModal">
                <h3>{t("Votre commentaire a été envoyé avec succès.")}</h3>
              </div>
            ) : (
              <div className="commentBoxModal">
                <img className="imghelp" src={HELP} alt="helpcenter" />
                <h3>
                  {t(
                    "Nous sommes ravis de vous accueillir dans notre centre d'assistance. Nous vous encourageons à partager vos réclamations, remarques et commentaires avec nous, car cela nous aide à améliorer continuellement nos services. Nous nous engageons à vous répondre dans les 24 heures suivant par e-mail."
                  )}
                </h3>
                <form onSubmit={handleSubmitComment}>
                  <textarea
                    className="helpholder"
                    placeholder={t("Ecrire .....")}
                    value={commentData.comment}
                    onChange={handleChange}
                    name="comment"
                  />
                  <button type="submit" onClick={handleSubmitComment}>
                    {t("Envoyer")}
                  </button>
                </form>
              </div>
            )}
          </Modal>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
