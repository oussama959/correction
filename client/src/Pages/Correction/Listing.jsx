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

  const handleCorrection = () => { // Fonction de gestion de la correction du texte
    setCorrection(null); // Réinitialise l'état "correction" à null
    if (text) { // Vérifie si le champ de texte n'est pas vide
      correct(text) // Appel de la fonction "correct" pour effectuer la correction du texte
        .then((data) => { // Gestion de la réponse de la requête asynchrone
          if (data) { // Vérifie si des données de correction sont renvoyées
            console.log(data); // Affiche les données de correction dans la console
            setCorrection(data); // Met à jour l'état "correction" avec les données de correction reçues
            if (data.MisspelledWords.length > 0) { // Vérifie s'il y a des mots mal orthographiés dans les données de correction
              let formattedText = text; // Copie le contenu du champ de texte dans une variable temporaire
              console.log(formattedText); // Affiche le texte formaté dans la console
              for (let i = 0; i < data.MisspelledWords.length; i++) { // Parcourt les mots mal orthographiés dans les données de correction
                formattedText = formattedText.replace( // Remplace chaque mot mal orthographié par une version entourée de balises HTML
                  data.MisspelledWords[i],
                  `<span>${data.MisspelledWords[i]}</span>`
                );
              }
              setFormatedText(formattedText); // Met à jour l'état "formatedText" avec le texte formaté
            }
          }
        })
        .catch((err) => { // Gestion des erreurs de la requête
          console.log(err); // Affiche l'erreur dans la console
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
              <label>{t("Language")} :</label>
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
                  {t("English")} {correction.language.en}%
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
                  {t("Frensh")} {correction.language.fr}%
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
                  {t("Arabic")} {correction.language.ar}%
                </div>
              </div>
            </div>
            <div>
              <label>Tense :</label>
              {correction.maxLanguage === "English" ? (
                <p>The tense of the text is {getTense(correction.tense)}</p>
              ) : correction.maxLanguage === "Français" ? (
                <p>Le temps du text est {getTense(correction.tense)}</p>
              ) : (
                <p>لغة النص هي {getTense(correction.tense)}</p>
              )}
            </div>
            <div>
            <label>{t("Form")} :</label>
              <p>{correction.form}</p>
            </div>
            <div>
              <label>{t("Element")} :</label>
              <p>{correction.tagged_text}</p>
            </div>
            <div>
              <label>{t("Misspelled")}{t("Words")}  :</label>
              <p>{correction.MisspelledWords}</p>
            </div>
            <div>
              <label>{t("Correction")} :</label>
              <p>{correction.corrected_text}</p>
            </div>
            <div>
              <label>{t("Suggestion")} :</label>
              <p>{correction.suggestion_text}</p>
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
