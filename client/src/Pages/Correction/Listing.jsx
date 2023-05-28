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
  const [text, setText] = useState("");
  const [formatedText, setFormatedText] = useState(null);

  const [correction, setCorrection] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const textareaRef = useRef(null);

  const handleCorrection = () => {
    setCorrection(null);
    if (text) {
      correct(text)
        .then((data) => {
          if (data) {
            console.log(data);
            setCorrection(data);
            if (data.MisspelledWords.length > 0) {
              let formattedText = text;
              console.log(formattedText);
              for (let i = 0; i < data.MisspelledWords.length; i++) {
                formattedText = formattedText.replace(
                  data.MisspelledWords[i],
                  <span>${data.MisspelledWords[i]}</span>
                );
              }
              setFormatedText(formattedText);
            }
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    textareaRef.current.focus();
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  const handleReset = () => {
    setText("");
    setFormatedText("Type here...");
    setIsDeleted(true);
    textareaRef.current.focus();
    setTimeout(() => {
      setIsDeleted(false);
    }, 1500);
  };

  const handleTextareaChange = (event) => {
    const content = event.target.value;
    setText(content);
    setTotalCounter(content.length);
    setRemainingCount(1000 - content.length);
  };

  return (
    <header>
      <div className="listingSection">
        <div>
          <div className="text-container">
            <div className="textarea-wrapper">
              <textarea
                ref={textareaRef}
                id="textarea"
                className="textarea"
                value={text}
                onChange={handleTextareaChange}
                placeholder={formatedText ? formatedText : "Type Here.."}
              ></textarea>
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
        {isCopied && <div className="message message-success">Texte copié</div>}
        {isDeleted && (
          <div className="message message-error">Texte supprimé</div>
        )}
      </div>
    </header>
  );
};

export default Listing;
