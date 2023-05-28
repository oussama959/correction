import React from "react";
import "./footer.css";
import { SiFacebook } from "react-icons/si";
import { BsLinkedin } from "react-icons/bs";
import { MdDesktopMac } from "react-icons/md";
import { FaRegCopyright } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="w-full flex justify-center my-2">
      <div className="footer flex items-center gap-3">
        <ul className="social_icon flex items-center gap-3">
          <li>
            <a href="https://www.facebook.com/MSKTEC/?locale=fr_FR">
              <SiFacebook size={20} />
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/company/msktechnologies/about/">
              <BsLinkedin size={20} />
            </a>
          </li>
          <li>
            <a href="https://mskpl.co/">
              <MdDesktopMac size={20} />
            </a>
          </li>
          <li>
            <a href="https://mskpl.co/">
              <FaRegCopyright size={20} />
            </a>{" "}
          </li>
          <li>
            <span className="text-gray-500 text-md">
              2023 MSKtechnologies | All Rights Reserved{" "}
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
