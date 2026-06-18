import React, { useState } from "react";
import "./grammaire.css";
import { getGrammaire } from "../../api";
import { useTranslation } from "react-i18next";

const Grammaire = () => {
  const [formData, setFormData] = useState({
    context: null,
    lang: "fr",
  });

  const [grammaire, setGrammaire] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null); 

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    console.log(formData);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setGrammaire(null);
    setErrorMessage(null); // Réinitialiser le message d'erreur

    if (formData.context && formData.lang) {
      getGrammaire(formData)
        .then((data) => {
          console.log(data);
          if (data.success) {
            setGrammaire(data.data);
            console.log(grammaire);
          } 
        })
        .catch((error) => {
          console.log(error.message);
          setErrorMessage(
            `La grammaire pour le mot "${formData.context}" n'a pas été trouvée.`
          ); // Afficher le message d'erreur
        });
    }
  };

  const getContext = (example, context) => {
    const listExample = example.split(" ");
    return listExample.find((mot) =>
      mot.toLowerCase().includes(context.toLowerCase())
    );
  };
  const { t } = useTranslation();

  return (
    <div className="grammaire-container">
      <div>
        <h1>{t("Grammaire")}</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label>{t("Mot")} :</label>
            <input
              type="text"
              name="context"
              placeholder="Entrez un mot"
              onChange={handleChange}
            />
          </div>
          <div>
            <label>{t("Langue")} :</label>
            <select name="lang" onChange={handleChange}>
              <option value="fr">{t("Français")}</option>
              <option value="en">{t("Anglais")}</option>
              <option value="ar">{t("Arabe")}</option>
              {/* Ajoutez d'autres options de langues si nécessaire */}
            </select>
          </div>
          <button type="submit">{t("Rechercher")}</button>
        </form>
        {errorMessage && <p className="error-message">{errorMessage}</p>} 
        {grammaire && (
          <div className="Result">
            <div>
              <label>{t("Type")}{t("grammatical")} :</label>
              <p>{grammaire.TypeGrammatical}</p>
            </div>
            <div>
              <label>{t("Exemple")} :</label>
              <p
                dangerouslySetInnerHTML={{
                  __html: grammaire.Example.replace(
                    getContext(grammaire.Example, grammaire.context),
                    `<span>${getContext(
                      grammaire.Example,
                      grammaire.context
                    )}</span>`
                  ),
                }}
              ></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Grammaire;
