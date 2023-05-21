import React from 'react';
import './footer.css';
import { SiFacebook } from 'react-icons/si';
import { BsLinkedin } from 'react-icons/bs';
import { MdDesktopMac } from 'react-icons/md';
import { FaRegCopyright } from 'react-icons/fa';


const Footer = () => {
  return (
    <div className='mainContent1'>
    <div className='footer'>
      <div className='waves'>
        <div className='wave' id='wave1'></div>
        <div className='wave' id='wave2'></div>
        <div className='wave' id='wave3'></div>
        <div className='wave' id='wave4'></div>
      </div>
      <ul className='social_icon'>
        <li><a href='https://www.facebook.com/MSKTEC/?locale=fr_FR'><SiFacebook /></a></li>
        <li><a href='https://www.linkedin.com/company/msktechnologies/about/'><BsLinkedin /></a></li>
        <li><a href='https://mskpl.co/'><MdDesktopMac /></a></li>
      </ul>
      <div className='copyright'>
         <p><FaRegCopyright />2023 MSKtechnologies | All Rights Reserved </p>
      </div>
    </div>
    </div>
  )
}

export default Footer;
