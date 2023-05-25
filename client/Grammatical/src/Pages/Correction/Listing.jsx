import React, { useState, useRef } from "react";
import { IoIosCopy } from "react-icons/io";
import { AiFillDelete } from "react-icons/ai";
import "./listing.css";

import { useTranslation } from "react-i18next";
import { correct } from "../../api";

const Listing = ({ isHidden }) => {
  const { t } = useTranslation();
  const [totalCounter, setTotalCounter] = useState(0);
  const [remainingCount, setRemainingCount] = useState(1000);
  const [text, setText] = useState(null);
  const [formatedText, setFormatedText] = useState(null);

  const [correction, setCorrection] = useState(null);

  const textareaRef = useRef(null);

  const handleCorrection = () => {
    // code pour corriger le texte ici
    setCorrection(null);
    if (text) {
      correct(text)
        .then((data) => {
          if (data) {
            console.log(data);
            setCorrection(data);
            if (data.MisspelledWords.length > 0) {
              let formatedText = text;
              console.log(formatedText);
              for (let i = 0; i < data.MisspelledWords.length; i++) {
                formatedText = formatedText.replace(
                  data.MisspelledWords[i],
                  `<span>${data.MisspelledWords[i]}</span>`
                );
              }
              setFormatedText(formatedText);
            }
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const handleCopy = () => {
    // code pour copier le texte ici
    navigator.clipboard.writeText(text);
    textareaRef.current.focus();
  };

  const handleReset = () => {
    setText(null);
    setFormatedText("Type here...");
    textareaRef.current.focus();
  };

  const handleTextareaChange = (event) => {
    setText(event.target.innerText);
    setTotalCounter(event.target.innerText.length);
    setRemainingCount(1000 - event.target.innerText.length);
  };

  return (
    <header>
      <div className="listingSection">
        <div>
          <div className="text-container">
            <div className="textarea-wrapper">
              <div
                contenteditable="true"
                ref={textareaRef}
                id="textarea"
                className="textarea"
                onInput={handleTextareaChange}
                dangerouslySetInnerHTML={{
                  __html: formatedText ? formatedText : "Type Here..",
                }}
              ></div>
              <button className="button-correction" onClick={handleCorrection}>
                {t("Correction")}
              </button>
              <div className="top-right-buttons">
                <button className="button-copy" onClick={handleCopy}>
                  <IoIosCopy />
                </button>
                <button className="button-delete" onClick={handleReset}>
                  <AiFillDelete />
                </button>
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
        </div>
        {correction && (
          <div className="Result">
            <div>
              <label>Language :</label>
              <p>{correction.maxLanguage}</p>
              <div className="flex gap-4 mb-4 ">
                <span className="bg-white rounded-md p-4 w-full">
                  English: {correction.language.en}%
                </span>
                <span className="bg-white rounded-md p-4 w-full">
                  Francais: {correction.language.fr}%
                </span>
                <span className="bg-white rounded-md p-4 w-full">
                  Arabic: {correction.language.ar}%
                </span>
              </div>
            </div>
            <div>
              <label>Form :</label>
              <p>{correction.form}</p>
            </div>
            <div>
              <label>Correction :</label>
              <p>{correction.corrected_text}</p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Listing;
