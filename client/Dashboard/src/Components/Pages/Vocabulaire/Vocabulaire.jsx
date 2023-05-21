import React from "react";
import styles from "../styles/Categories.module.css";
import Vocabulairelist from "./Vocabulairelist";

function Vocabulaire({
  notfoundlang,
  notfoundcontext,
  deleteParameters,
  itemAdded,
  itemDeleted,
  itemEdited,
}) {
  return (
    <div>
      <h1 className={styles.header}>Vocabulaire</h1>
      <hr />

      <Vocabulairelist
        notfoundlang={notfoundlang}
        notfoundcontext={notfoundcontext}
        deleteParameters={deleteParameters}
        itemAdded={itemAdded}
        itemDeleted={itemDeleted}
        itemEdited={itemEdited}
      />
    </div>
  );
}

export default Vocabulaire;
