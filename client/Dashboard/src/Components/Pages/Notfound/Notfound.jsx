import React from "react";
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
      <h1>Not found</h1>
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
