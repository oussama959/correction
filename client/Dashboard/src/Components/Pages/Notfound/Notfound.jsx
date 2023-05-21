import React from "react";
import styles from "../styles/Categories.module.css";
import Listdemo from "../Listdemo";

function Notfound({
  handleConjugaisonToggle,
  handleGrammaireToggle,
  handleOrthographeToggle,
  handleVocabulaireToggle,
  passParameter,
  itemDeleted,
}) {
  return (
    <div>
      <h1 className={styles.header}>Not found</h1>
      <hr />

      <Listdemo
        handleConjugaisonToggle={handleConjugaisonToggle}
        handleGrammaireToggle={handleGrammaireToggle}
        handleOrthographeToggle={handleOrthographeToggle}
        handleVocabulaireToggle={handleVocabulaireToggle}
        passParameter={passParameter}
        itemDeleted={itemDeleted}
      />
    </div>
  );
}

export default Notfound;
