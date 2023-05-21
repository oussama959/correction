import React, { useState } from "react";
import "../Grammaire/grammaire.css";
import { getOrthographe } from "../../api";

const Orthographe = () => {
  const [formData, setFormData] = useState({
    context: null,
    lang: "fr",
  });

  const [orthographe, setOrthographe] = useState(null);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setOrthographe(null);
    if (formData.context && formData.lang) {
      console.log(formData);
      getOrthographe(formData)
        .then((data) => {
          console.log(data);
          if (data.success) {
            setOrthographe(data.data);
            console.log(orthographe);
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
        <h1> Orthographe </h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Mot :</label>
            <input
              type="text"
              placeholder="Entrez un mot"
              name="context"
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
        {orthographe && (
          <div className="Result">
            <div>
              <label>TypeOrthographique :</label>
              <p>{orthographe.TypeOrthographique}</p>
            </div>
            <div>
              <label>Example :</label>
              <p
                dangerouslySetInnerHTML={{
                  __html: orthographe.Example.replace(
                    getContext(orthographe.Example, orthographe.context),
                    `<span>${getContext(
                      orthographe.Example,
                      orthographe.context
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

export default Orthographe;
