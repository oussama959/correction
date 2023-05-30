import React, { useState } from "react";
import "./conjugaison.css";
import { getConjugaison } from "../../api";
import { useTranslation } from "react-i18next";

const Conjugaison = () => {
  const [formData, setFormData] = useState({
    context: null,
    lang: "fr",
    temps: [],
  });
  const [conjugationTable, setConjugationTable] = useState(null);

  const [tense, setTense] = useState("present");
  const [selectedTenses, setSelectedTenses] = useState([]);

  const handleTenseChange = (event) => {
    setTense(event.target.value);
    setSelectedTenses([]);
  };

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    console.log(formData);
  };

  const handleSelectTense = (event) => {
    const tense = event.target.value;
    const alreadyChecked = Boolean(selectedTenses.find((t) => t == tense));
    if (alreadyChecked) {
      const filtredSelectedTense = selectedTenses.filter((t) => t != tense);
      setSelectedTenses(filtredSelectedTense);
    } else {
      const newSelectedTense = selectedTenses;
      newSelectedTense.push(tense);
      setSelectedTenses(newSelectedTense);
    }
    setFormData({ ...formData, temps: selectedTenses });
  };

  const conjugateVerbe = () => {
    setConjugationTable([]);
    if (formData.context && formData.temps && formData.lang) {
      console.log(formData);
      getConjugaison(formData)
        .then((data) => {
          console.log(data);
          if (data.success) {
            setConjugationTable(data.data);
          }
        })
        .catch((error) => {
          console.log(error.message);
        });
    }
  };

  const tenseOptions = {
    present: ["présent"],
    passe: [
      "passé composé",
      "imparfait",
      "passé simple",
      "plus-que-parfait",
      "passé antérieur",
    ],
    futur: ["futur simple", "futur antérieur"],
  };

  const { t } = useTranslation();

  return (
    <div className="conjugaison-container">
      <div>
        <h1>{t("Conjugaison")}</h1>
        <label>
          {t("Verb")} :
          <input type="text" name="context" onChange={handleChange} />
        </label>
        <label>
          Langue :
          <select name="lang" onChange={handleChange}>
            <option value="fr">Français</option>
            <option value="en">Anglais</option>
            <option value="ar">Arabe</option>
            {/* Ajoutez d'autres options de langues si nécessaire */}
          </select>
        </label>
        <label>
          Temps :
          <select onChange={handleTenseChange}>
            <option value="present">Présent</option>
            <option value="passe">Passé composé</option>
            <option value="futur">Futur</option>
          </select>
        </label>
        <div>
          {tenseOptions[tense].map((option) => (
            <label key={option}>
              {option}
              <input
                type="checkbox"
                name="tense"
                value={option}
                onChange={handleSelectTense}
              />
            </label>
          ))}
        </div>
        <button className="btn" onClick={conjugateVerbe}>
          Rechercher
        </button>
      </div>
      {conjugationTable && (
        <div>
          <table>
            <thead>
              <tr>
                <th>Temps</th>
                <th>Je</th>
                <th>Tu</th>
                <th>Il/Elle/On</th>
                <th>Nous</th>
                <th>Vous</th>
                <th>Ils/Elles</th>
              </tr>
            </thead>
            <tbody>
              {conjugationTable.map((c, index) => (
                <tr key={index}>
                  <td>{c.temps}</td>
                  <td>{c.je}</td>
                  <td>{c.tu}</td>
                  <td>{c.il}</td>
                  <td>{c.nous}</td>
                  <td>{c.vous}</td>
                  <td>{c.elle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Conjugaison;
