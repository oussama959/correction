import React from "react";
import { useState } from "react";
import "./sidebar.css";
import { Link, useNavigate } from "react-router-dom";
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
import { logout } from "../../slices/authSlice";
import { useLogoutMutation } from "../../slices/usersApiSlice";
import { useDispatch, useSelector } from "react-redux";

const Sidebar = () => {
  const [showModal, setShowModal] = useState(false); // État pour afficher ou masquer la boîte de dialogue modale

  const { userInfo } = useSelector((state) => state.auth); // Récupère les informations de l'utilisateur à partir du store Redux

  const [commentData, setCommentData] = useState({
    user: userInfo.name,
    comment: null,
  }); // État pour stocker les données du commentaire

  const [commentSent, setCommentSent] = useState(false); // État pour indiquer si le commentaire a été envoyé avec succès

  const { t } = useTranslation(); // Utilise le hook useTranslation pour obtenir les traductions
  const isRTL = t.language === "ar"; // Vérifie si la langue actuelle est RTL (de droite à gauche)

  const handleOpenModal = () => {
    setShowModal(true); // Ouvre la boîte de dialogue modale
  };

  const handleCloseModal = () => {
    setShowModal(false); // Ferme la boîte de dialogue modale
  };

  const handleSubmitComment = (event) => {
    event.preventDefault(); // Empêche le rechargement de la page lors de la soumission du formulaire
    if (commentData.user && commentData.comment) {
      createComment(commentData)
        .then((data) => {
          setCommentSent(true); // Définit l'état du commentaire envoyé à true
          setTimeout(() => {
            setCommentSent(false);
            setCommentData({ ...commentData, comment: null }); // Réinitialise les données du commentaire
            setShowModal(false); // Ferme la boîte de dialogue modale après 3 secondes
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
    setCommentData({ ...commentData, [event.target.name]: event.target.value }); // Met à jour les données du commentaire lorsqu'un changement est effectué dans le champ de saisie
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate("/login"); // Déconnecte l'utilisateur, redirige vers la page de connexion
    } catch (err) {
      console.log(err);
    }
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
          {/* Liens vers différentes parties de l'application */}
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
          {/* Liens vers les paramètres de l'application */}
          <li className="listItem">
            <Link to="/aboutus" className="menuLink flex">
              <FaInfoCircle className="icon" />
              <span className="smalltext">{t("AboutUs")}</span>
            </Link>
          </li>

          <li className="listItem">
            <button className="menuLink flex">
              <MdModeNight className="icon" />
              <span className="smalltext">{t("ModeSombre")}</span>
            </button>
          </li>

          <li className="listItem">
            <button className="menuLink flex" onClick={handleLogout}>
              <FiLogOut className="icon" />
              <span className="smalltext">{t("LogOut")}</span>
            </button>
          </li>
        </ul>
      </div>

      <div className="sideBarCard">
        {/* Section d'aide avec une boîte de dialogue modale */}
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
