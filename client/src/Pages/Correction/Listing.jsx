import React, { useState, useRef } from "react";
import { IoIosCopy } from "react-icons/io";
import { AiFillDelete } from "react-icons/ai";
import "./listing.css";
import { LineProgressBar } from "@frogress/line";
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

  const getTense = (tenses) => {
    if (typeof tenses == "array") {
      return tenses.map((t) => t + " ");
    } else return tenses;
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

              <div className="my-6 w-[100%]">
                <div
                  style={{
                    width:
                      Math.round(correction.language.en) == 0
                        ? "14%"
                        : `${correction.language.en + 14}%`,
                  }}
                  className={`my-3 bg-gradient-to-r from-[#9e57dc] to-[#7b37b8] rounded-full font-semibold text-white flex items-center py-2 ps-6`}
                >
                  English {correction.language.en}%
                </div>
                <div
                  style={{
                    width:
                      Math.round(correction.language.fr) == 0
                        ? "14%"
                        : `${correction.language.fr + 14}%`,
                  }}
                  className={`my-3 bg-gradient-to-r from-[#9e57dc] to-[#7b37b8] rounded-full font-semibold text-white flex items-center py-2 ps-6`}
                >
                  Frensh {correction.language.fr}%
                </div>
                <div
                  style={{
                    width:
                      Math.round(correction.language.ar) == 0
                        ? "14%"
                        : `${correction.language.ar + 14}%`,
                  }}
                  className={`my-3 bg-gradient-to-r from-[#9e57dc] to-[#7b37b8] rounded-full font-semibold text-white flex items-center py-2 ps-6`}
                >
                  Arabic {correction.language.ar}%
                </div>
              </div>
            </div>
            <div>
              <label>Tense :</label>
              {correction.maxLanguage === "English" ? (
                <p>The language of the text is {getTense(correction.tense)}</p>
              ) : correction.maxLanguage === "Français" ? (
                <p>La langue du text est {getTense(correction.tense)}</p>
              ) : (
                <p>لغة النص هي {getTense(correction.tense)}</p>
              )}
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
