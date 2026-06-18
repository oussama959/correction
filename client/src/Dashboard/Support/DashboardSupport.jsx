import React from "react";
import { useQuery, useQueryClient } from "react-query";
import { getAllComments } from "../../api";

const DashboardSupport = () => {
  const { data: Comments } = useQuery("Comments", getAllComments);

  const formatDate = (date) => {
    const formattedDate = new Date(date);
    return `${formattedDate.toLocaleDateString()} ${formattedDate.toLocaleTimeString()}`;
  };

  return (
    <div className="conjugaison-container">
      <div>
        <h1>Page support</h1>
        {Comments && (
          <div>
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Comment</th>
                  <th>Date et Heure</th>
                  <th>Traitement</th>
                </tr>
              </thead>
              <tbody>
                {Comments.map((comment) => (
                  <tr>
                    <td>{comment.user}</td>
                    <td>{comment.comment}</td>
                    <td>{formatDate(comment.createdAt)}</td>
                    <td>{comment.isProcessed ? "Traitée" : "Non traitée"}</td> 
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardSupport;
