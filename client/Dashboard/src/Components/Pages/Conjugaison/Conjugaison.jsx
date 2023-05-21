import React from "react";
import styles from "../styles/Categories.module.css";
import Conjugaisonlist from "./Conjugaisonlist";

function Conjugaison({
  notfoundlang,
  notfoundcontext,
  deleteParameters,
  itemAdded,
  itemDeleted,
  itemEdited,
}) {
  return (
    <div>
      <h1 className={styles.header}>Conjugaison</h1>
      <hr />

      <Conjugaisonlist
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

export default Conjugaison;
