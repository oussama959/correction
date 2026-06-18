import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { deleteNotFound, getNotFound } from "../../api";
import { AiFillDelete, AiFillPlusCircle } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const navigate = useNavigate();

  const queryClient = useQueryClient();
  const { data: notFound } = useQuery("notFound", getNotFound);

  const deleteNotFoundMutation = useMutation(deleteNotFound, {
    onSuccess: () => {
      queryClient.invalidateQueries("notFound");
    },
  });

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

  const { t } = useTranslation();

  return (
    <div className="conjugaison-container">
      <div>
        <h1>{t("Not")}{t("Found")}{t("List")} </h1>
        {notFound && (
          <div>
            <table>
              <thead>
                <tr>
                  <th>{t("Context")}</th>
                  <th>{t("Language")}</th>
                  <th>{t("Type")}</th>
                  <th>{t("Action")}</th>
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
