import React from "react";
import styles from "../styles/Categories.module.css";
import Orthographelist from "./Orthographelist";

function Orthographe({
  notfoundlang,
  notfoundcontext,
  deleteParameters,
  itemAdded,
  itemDeleted,
  itemEdited,
}) {
  return (
    <div>
      <h1 className={styles.header}>Orthographe</h1>
      <hr />

      <Orthographelist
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

export default Orthographe;
