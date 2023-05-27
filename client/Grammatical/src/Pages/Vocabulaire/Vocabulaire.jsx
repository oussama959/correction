import React, { useState } from "react";
import "../Grammaire/grammaire.css";
import { getVocabulaire } from "../../api";

const Vocabulaire = () => {
  const [formData, setFormData] = useState({
    context: null,
    lang: "fr",
  });

  const [vocabulaire, setVocabulaire] = useState(null);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setVocabulaire(null);
    if (formData.context && formData.lang) {
      getVocabulaire(formData)
        .then((data) => {
          console.log(data);
          if (data.success) {
            setVocabulaire(data.data);
            console.log(vocabulaire);
          }
        })
        .catch((error) => {
          console.log(error.message);
        });
    }
  };

  const getContext = (Examples, context) => {
    console.log(Examples);
    const listExample = Examples.split(" ");
    return listExample.find((mot) => mot.includes(context));
  };

  return (
    <div className="grammaire-container">
      <div>
        <h1>Vocabulaire </h1>
        <div>
          <label>Mot :</label>
          <input
            type="text"
            placeholder="Entrez un mot"
            name="context"
            onChange={handleChange}
          />
        </div>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Langue :</label>
            <select name="lang" onChange={handleChange}>
              <option value="fr">Français</option>
              <option value="en">Anglais</option>
              <option value="ar">Arabic</option>
              {/* Ajoutez d'autres options de langues si nécessaire */}
            </select>
          </div>
          <button type="submit">Rechercher</button>
        </form>
        {vocabulaire && (
          <div className="Result">
            <div>
              <label>Definition :</label>
              <p
                dangerouslySetInnerHTML={{
                  __html: vocabulaire.Definition.replace(
                    getContext(vocabulaire.Definition, vocabulaire.context),
                    `<span>${getContext(
                      vocabulaire.Definition,
                      vocabulaire.context
                    )}</span>`
                  ),
                }}
              ></p>
            </div>
            <div>
              <label>Example :</label>
              <p
                dangerouslySetInnerHTML={{
                  __html: vocabulaire.Examples.replace(
                    getContext(vocabulaire.Examples, vocabulaire.context),
                    `<span>${getContext(
                      vocabulaire.Examples,
                      vocabulaire.context
                    )}</span>`
                  ),
                }}
              ></p>
            </div>
            <div>
              <label>Synonyme:</label>
              <p>{vocabulaire.Synonyme}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vocabulaire;
