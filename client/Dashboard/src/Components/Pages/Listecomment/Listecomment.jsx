import React, { useState, useEffect } from "react";
import "./listecomment.css";
import { getAllComments } from "../../../api.js";

const Listecomment = () => {
  const [comments, setComments] = useState([]);

  // Charger les commentaires depuis un backend ou une API
  useEffect(() => {
    getAllComments()
      .then((data) => setComments(data))
      .catch((error) => console.error(error));
  }, []);

  // Marquer un commentaire comme traité
  const handleCommentClick = (commentId) => {
    const updatedComments = comments
      .map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment,
            isProcessed: true,
          };
        }
        return comment;
      })
      .sort((a, b) =>
        a.isProcessed === b.isProcessed ? 0 : a.isProcessed ? 1 : -1
      ); // trier les commentaires par statut (traité ou non traité)
    setComments(updatedComments);
  };

  return (
    <div>
      <h1>Commentaires des utilisateurs</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Utilisateur</th>
            <th>Commentaire</th>
            <th>Coordonnées</th>
            <th>Traité</th>
          </tr>
        </thead>
        <tbody>
          {comments.map((comment) => (
            <tr key={comment._id}>
              <td>{comment._id}</td>
              <td>{comment.user}</td>
              <td>{comment.comment}</td>
              <td>{comment.coordinates}</td>
              <td>
                <div className="checkbox-container">
                  <label>
                    <input
                      type="checkbox"
                      checked={comment.isProcessed}
                      onChange={() => handleCommentClick(comment.id)}
                    />
                  </label>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Listecomment;
