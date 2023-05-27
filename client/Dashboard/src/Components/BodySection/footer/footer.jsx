import React from "react";
import { SiFacebook } from "react-icons/si";
import { BsLinkedin } from "react-icons/bs";
import { MdDesktopMac } from "react-icons/md";
import { FaRegCopyright } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <ul className="absolute bottom-10 left-[40%] flex items-center gap-4">
        <li>
          <a href="https://www.facebook.com/MSKTEC/?locale=fr_FR">
            <SiFacebook size={18} />
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/company/msktechnologies/about/">
            <BsLinkedin size={18} />
          </a>
        </li>
        <li>
          <a href="https://mskpl.co/">
            <MdDesktopMac size={18} />
          </a>
        </li>
        <li>
          <p className="flex items-center gap-3 text-md">
            <FaRegCopyright size={18} />
            2023 MSK Technologies | All Rights Reserved
          </p>
        </li>
      </ul>
    </div>
  );
};

export default Footer;
