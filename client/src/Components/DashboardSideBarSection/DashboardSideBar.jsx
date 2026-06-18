import React from "react";
import "./sidebar.css";
import { Link, useNavigate } from "react-router-dom";
import LOGO from "../../assets/LOGO.png";
import { GiSilverBullet } from "react-icons/gi";
import { TbBrandGrammarly } from "react-icons/tb";
import { TbVocabulary } from "react-icons/tb";
import { BsTextIndentLeft, BsQuestionCircle } from "react-icons/bs";
import { FaInfoCircle } from "react-icons/fa";
import { MdModeNight } from "react-icons/md";
import { FiLogOut } from "react-icons/fi";
import { CgSearchFound } from "react-icons/cg";
import { MdVerifiedUser } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useLogoutMutation } from "../../slices/usersApiSlice";
import { logout } from "../../slices/authSlice";

const DashboardSidebar = () => {
 

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  const { t } = useTranslation();

  return (
    <div className={`sideBar grid`} >
      <div className="logoDiv flex">
        <img src={LOGO} alt="Logo" />
        <h2>Grammatical.</h2>
      </div>

      <div className="menuDiv">
        <h3 className="divTitle">{t("QuickMenu")}</h3>
        <ul className="menuLists grid">

        <li className="listItem">
            <Link to="/dashboard/useradmin" className="menuLink flex">
              <MdVerifiedUser className="icon" />
              <span className="smalltext">{t("Verification")}</span>
            </Link>
          </li>

          <li className="listItem">
            <Link to="/dashboard/notfound" className="menuLink flex">
              <CgSearchFound className="icon" />
              <span className="smalltext">{t("Not")}{t("Found")}</span>
            </Link>
          </li>

          <li className="listItem">
            <Link to="/dashboard/conjugaison" className="menuLink flex">
              <GiSilverBullet className="icon" />
              <span className="smalltext">{t("Conjugaison")}</span>
            </Link>
          </li>

          <li className="listItem">
            <Link to="/dashboard/grammaire" className="menuLink flex">
              <TbBrandGrammarly className="icon" />
              <span className="smalltext">{t("Grammaire")}</span>
            </Link>
          </li>

          <li className="listItem">
            <Link to="/dashboard/vocabulaire" className="menuLink flex">
              <TbVocabulary className="icon" />
              <span className="smalltext">{t("Vocabulaire")}</span>
            </Link>
          </li>

          <li className="listItem">
            <Link to="/dashboard/orthographe" className="menuLink flex">
              <BsTextIndentLeft className="icon" />
              <span className="smalltext">{t("Orthographe")}</span>
            </Link>
          </li>

          <li className="listItem">
            <Link to="/dashboard/UserAdmin" className="menuLink flex">
              <BsTextIndentLeft className="icon" />
              <span className="smalltext">{t("users")}</span>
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
        <BsQuestionCircle className="icon" />
        <div className="cardContent">
          <div className="circle1"></div>
          <div className="circle2"></div>
          <h3>{t("HelpCenter.Title")}</h3>
          <p>{t("HelpCenter.ParagraphAdmin")}</p>
          <Link to="/dashboard/support" className="btn">
            {t("HelpCenter.ButtonTextAdmin")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardSidebar;
