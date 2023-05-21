import React, { useState } from 'react';
import './top.css';
import { BiSearchAlt } from 'react-icons/bi';

import userimage from '../../../assets/userimage.png';

import france from '../../../assets/france.png';
import saudiarabia from '../../../assets/saudiarabia.png';
import uk from '../../../assets/uk.png';
import germany from '../../../assets/germany.png';
import spain from '../../../assets/spain.png';


const Top = () => {

  return (
    <div className='topSection'>
      <div className='headerSection flex'>
        <div className='title'>
          <h1>Welcome to Grammatical.</h1>
          <p>Hello Admin-name</p>
        </div>

        <div className='searchBar flex'>
          <input type="text" placeholder='Search '/>
          <BiSearchAlt className="icon"/>
        </div>

        <div className='userDiv flex'>
          <div className='userImage'>
            <img src={france} alt="User" />
          </div>
          <div className='userImage'>
            <img src={saudiarabia} alt="User" />
          </div>
          <div className='userImage'>
            <img src={uk} alt="User" />
          </div>
          <div className='userImage'>
            <img src={germany} alt="User" />
          </div>
          <div className='userImage'>
            <img src={spain} alt="User" />
          </div>
          <div className='userImage'>
            <img src={userimage} alt="User" />
          </div>
        </div>
      </div>

    </div>
  );
};

export default Top;
