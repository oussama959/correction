import React from 'react';
import { useState } from 'react';
import './sidebar.css';
import { Link } from 'react-router-dom'; 
import LOGO from '../../assets/LOGO.png';
import { GiSilverBullet } from 'react-icons/gi';
import { CgSearchFound } from 'react-icons/cg';
import { TbBrandGrammarly } from 'react-icons/tb';
import { TbVocabulary } from 'react-icons/tb';
import { BsTextIndentLeft, BsQuestionCircle } from 'react-icons/bs';
import { MdModeNight} from 'react-icons/md';
import { FiLogOut } from 'react-icons/fi';
import Conjugaison from '../Pages/Conjugaison/Conjugaison.jsx';
import Grammaire from '../Pages/Grammaire/Grammaire';
import Orthographe from '../Pages/Orthographe/Orthographe';
import Vocabulaire from '../Pages/Vocabulaire/Vocabulaire';
import Notfound from '../Pages/Notfound/Notfound';
import { useHistory } from 'react-router-dom';
import Listecomment from '../Pages/Listecomment/Listecomment';

const Sidebar = () => {
  const history = useHistory();

  const handleExamineClick = () => {
    history.push('/Listecomment');
  };
  
  return (
    <div className='sideBar grid'>
      <div className="logoDiv flex">
        <img src={LOGO} alt="Logo" />
        <h2>Grammatical.</h2>
      </div>
        
      <div className="menuDiv">
        <h3 className="divTitle">
          QUICK MENU
        </h3>
          <ul className="menuLists grid">

          <li className="listItem">
            <Link to='/Notfound' className='menuLink flex'>
              <CgSearchFound className="icon"/>
              <span className='smalltext'>
                Notfound
              </span>
            </Link>
          </li>

          <li className="listItem">
            <Link to='/Conjugaison' className='menuLink flex'>
              <GiSilverBullet className="icon"/>
              <span className='smalltext'>
                Conjugaison
              </span>
            </Link>
          </li>
            
            
            <li className="listItem">
              <Link to='/Grammaire' className='menuLink flex'>
                <TbBrandGrammarly className="icon"/>
                <span className='smalltext'>
                  Grammaire
                </span>
              </Link>
            </li>

            <li className="listItem">
              <Link to='/Vocabulaire' className='menuLink flex'>
                <TbVocabulary className="icon"/>
                <span className='smalltext'>
                  Vocabulaire
                </span>
              </Link>
            </li>

            <li className="listItem">
             <Link to='/Orthographe' className='menuLink flex'>
                <BsTextIndentLeft className="icon"/>
                <span className='smalltext'>
                  Orthographe
                </span>
              </Link>
            </li>

          </ul>

        </div>

      
    

      <div className="menuDiv">
          <h3 className="divTitle">
            SETTINGS
          </h3>
          <ul className="menuLists grid">

            
            <li className="listItem">
              <a herf="#" className='menuLink flex'>
                <MdModeNight className="icon"/>
                <span className='smalltext'>
                  Mode Sombre  
                </span>
              </a>
            </li>

            

            <li className="listItem">
              <a herf="#" className='menuLink flex'>
                <FiLogOut className="icon"/>
                <span className='smalltext'>
                  Log out 
                </span>
              </a>
            </li>


          </ul>
      </div>

      <div className="sideBarCard">
      <BsQuestionCircle className="icon"/>
      <div className='cardContent'>
        <div className='circle1'></div>
        <div className='circle2'></div>

        <h3>Help Center</h3>
        <p>Gérer les commentaires et les réclamations</p>
        <button className='btn' onClick={handleExamineClick}>Examiner</button>
      </div>
    </div>
    </div>


  )
}

export default Sidebar