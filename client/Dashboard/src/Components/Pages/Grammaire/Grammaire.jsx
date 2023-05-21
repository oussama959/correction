import React from "react";
import styles from "../styles/Categories.module.css";
import Grammairelist from "./Grammairelist";

function Grammaire({
  notfoundlang,
  notfoundcontext,
  deleteParameters,
  itemAdded,
  itemDeleted,
  itemEdited,
}) {
  return (
    <div>
      <h1 className={styles.header}>Grammaire</h1>
      <hr />

      <Grammairelist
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

export default Grammaire;
