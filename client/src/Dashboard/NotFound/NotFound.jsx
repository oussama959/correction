import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { deleteNotFound, getNotFound } from "../../api";
import { AiFillDelete, AiFillPlusCircle } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  const queryClient = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const { data: notFound } = useQuery("notFound", getNotFound);

  const deleteNotFoundMutation = useMutation(deleteNotFound, {
    onSuccess: () => {
      queryClient.invalidateQueries("notFound");
    },
  });

  const closeModal = () => {
    setShowModal(false);
  };

  const handleAjout = (type) => {
    switch (type) {
      case "conjugaison":
        navigate("/dashboard/conjugaison");
        return;
      case "grammaire":
        navigate("/dashboard/grammaire");
        return;
      case "orthographe":
        navigate("/dashboard/orthographe");
        return;
      case "vocabulaire":
        navigate("/dashboard/vocabulaire");
        return;
      default:
        return;
    }
  };

  return (
    <div className="conjugaison-container">
      <div>
        <h1>Not Found List</h1>
        {notFound && (
          <div>
            <table>
              <thead>
                <tr>
                  <th>Context</th>
                  <th>Language</th>
                  <th>Type</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {notFound.map((nF, index) => (
                  <tr key={index}>
                    <td>{nF.context}</td>
                    <td>{nF.language}</td>
                    <td>{nF.type}</td>
                    <td className="flex gap-2 items-center">
                      <button
                        className="iconBtn"
                        onClick={() => handleAjout(nF.type)}
                      >
                        <AiFillPlusCircle />
                      </button>
                      <button
                        className="iconBtn"
                        onClick={() =>
                          deleteNotFoundMutation.mutate({ id: nF._id })
                        }
                      >
                        <AiFillDelete />
                      </button>
                    </td>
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

export default NotFound;
