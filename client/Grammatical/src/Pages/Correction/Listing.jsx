import React, { useState } from "react";
import { IoIosCopy } from "react-icons/io";
import { AiFillDelete } from "react-icons/ai";
import "./listing.css";

import { useTranslation } from "react-i18next";

const Listing = ({ isHidden }) => {
  const { t } = useTranslation();
  const [totalCounter, setTotalCounter] = useState(0);
  const [remainingCount, setRemainingCount] = useState(1000);
  const [textareaValue, setTextareaValue] = useState("");

  const handleCorrection = () => {
    // code pour corriger le texte ici
  };

  const handleCopy = () => {
    // code pour copier le texte ici
  };

  const handleTextareaChange = (event) => {
    setTextareaValue(event.target.value);
    setTotalCounter(event.target.value.length);
    setRemainingCount(1000 - event.target.value.length);
  };

  return (
    <header>
      <div className="listingSection">
        <div>
          <div className="text-container">
            <div className="textarea-wrapper">
              <textarea
                id="textarea"
                className="textarea"
                placeholder={t("TypeHere")}
                maxLength="1000"
                value={textareaValue}
                onChange={handleTextareaChange}
              ></textarea>
              <button className="button-correction" onClick={handleCorrection}>
                {t("Correction")}
              </button>
              <div className="top-right-buttons">
                <button className="button-copy" onClick={handleCopy}>
                  <IoIosCopy />
                </button>
                <button className="button-delete" onClick={handleCopy}>
                  <AiFillDelete />
                </button>
              </div>
            </div>
          </div>
          <div className="counter-container">
            <p>
              {t("TotalCharacters")}:{" "}
              <span id="total-counter">{totalCounter}</span>
            </p>
            <p>
              {t("Remaining")}:{" "}
              <span id="remaining-count">{remainingCount}</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Listing;
