import React, { useState } from "react";
import "./grammaire.css";
import { getGrammaire } from "../../api";

const Grammaire = () => {
  const [formData, setFormData] = useState({
    context: null,
    lang: "fr",
  });

  const [grammaire, setGrammaire] = useState(null);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    console.log(formData);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setGrammaire(null);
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
        });
    }
  };

  const getContext = (example, context) => {
    const listExample = example.split(" ");
    return listExample.find((mot) =>
      mot.toLowerCase().includes(context.toLowerCase())
    );
  };

  return (
    <div className="grammaire-container">
      <div>
        <h1>Grammaire</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Mot :</label>
            <input
              type="text"
              name="context"
              placeholder="Entrez un mot"
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Langue :</label>
            <select name="lang" onChange={handleChange}>
              <option value="fr">Français</option>
              <option value="en">Anglais</option>
              {/* Ajoutez d'autres options de langues si nécessaire */}
            </select>
          </div>
          <button type="submit">Rechercher</button>
        </form>
        {grammaire && (
          <div className="Result">
            <div>
              <label>Type grammatical :</label>
              <p>{grammaire.TypeGrammatical}</p>
            </div>
            <div>
              <label>Exemple :</label>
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
