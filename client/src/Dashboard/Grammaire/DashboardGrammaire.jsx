import React, { useRef, useState } from "react";
import { FaEdit, FaPlusCircle } from "react-icons/fa";
import { BiSearchAlt } from "react-icons/bi";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { Modal } from "flowbite-react";
import {
  getGrammaireList,
  deleteGrammaire,
  createGrammaire,
  updateGrammaire,
} from "../../api";
import { AiFillDelete } from "react-icons/ai";

const DashboardGrammaire = () => {
  const [lang, setLang] = useState("fr");

  const [formData, setFormData] = useState({
    context: "",
    TypeGrammatical: "",
    Example: "",
    lang: "fr",
  });

  const rootRef = useRef(null);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState(null);

  const toggleModal = (mode) => {
    if (mode === "add" || mode === "edit") {
      setModalMode(mode);
    } else {
      setModalMode(null);
    }
    setShowModal(!showModal);
    if (showModal) {
      setFormData({
        context: "",
        TypeGrammatical: "",
        Example: "",
        lang: "fr",
      });
    }
  };

  const queryClient = useQueryClient();
  const { data: Grammaire } = useQuery("Grammaire", getGrammaireList);

  const getGrammaireMutation = useMutation(getGrammaireList, {
    onSuccess: () => {
      queryClient.invalidateQueries("Grammaire");
    },
  });

  const deleteGrammaireMutation = useMutation(deleteGrammaire, {
    onSuccess: () => {
      queryClient.invalidateQueries("Grammaire");
    },
  });
  const createGrammaireMutation = useMutation(createGrammaire, {
    onSuccess: () => {
      queryClient.invalidateQueries("Grammaire");
    },
  });
  const updateGrammaireMutation = useMutation(updateGrammaire, {
    onSuccess: () => {
      queryClient.invalidateQueries("Grammaire");
    },
  });

  return (
    <div className="conjugaison-container" ref={rootRef}>
      <h1>Grammaire</h1>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div>
            <label htmlFor="lang">Sélectionner la langue</label>
            <select
              id="lang"
              name="lang"
              onChange={(event) => setLang(event.target.value)}
            >
              <option value="fr">Français</option>
              <option value="en">Anglais</option>
              <option value="ar">Arabe</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            className="iconBtn flex gap-2"
            onClick={() => getGrammaireMutation.mutate()}
          >
            Recherche
            <BiSearchAlt />
          </button>
          <button
            className="iconBtn flex gap-2"
            onClick={() => toggleModal("add")}
          >
            Ajoute
            <FaPlusCircle />
          </button>
        </div>
      </div>
      <div>
        {Grammaire ? (
          <table>
            <thead>
              <tr>
                <th>Context</th>
                <th>TypeGrammatical</th>
                <th>Example</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <GrammaireRows
                lang={lang}
                data={Grammaire[lang]}
                deleteGrammaireMutation={deleteGrammaireMutation}
                toggleModal={toggleModal}
                setFormData={setFormData}
              />
            </tbody>
          </table>
        ) : (
          <p>No Data found</p>
        )}
      </div>
      <GrammaireModal
        showModal={showModal}
        handleChange={handleChange}
        formData={formData}
        rootRef={rootRef}
        createGrammaireMutation={createGrammaireMutation}
        updateGrammaireMutation={updateGrammaireMutation}
        toggleModal={toggleModal}
        modalMode={modalMode}
      />
    </div>
  );
};

export default DashboardGrammaire;

const GrammaireRows = ({
  lang,
  data,
  deleteGrammaireMutation,
  toggleModal,
  setFormData,
}) => {
  return data.map((g) => (
    <tr>
      <td>{g.context}</td>
      <td>{g.TypeGrammatical}</td>
      <td>{g.Example}</td>
      <td>
        <div className="flex gap-2">
          <button
            className="iconBtn flex gap-2"
            onClick={() => {
              toggleModal("edit");
              setFormData({ ...g, lang });
            }}
          >
            <FaEdit />
          </button>
          <button
            className="iconBtn flex gap-2"
            onClick={() => deleteGrammaireMutation.mutate({ lang, id: g._id })}
          >
            <AiFillDelete />
          </button>
        </div>
      </td>
    </tr>
  ));
};

const GrammaireModal = ({
  showModal,
  toggleModal,
  handleChange,
  formData,
  rootRef,
  createGrammaireMutation,
  updateGrammaireMutation,
  modalMode,
}) => {
  console.log(formData);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (modalMode === "add") {
      createGrammaireMutation.mutate({ formData });
    } else if (modalMode === "edit") {
      updateGrammaireMutation.mutate({ formData, id: formData._id });
    }
    toggleModal();
  };

  return (
    <Modal
      root={rootRef.current ?? undefined}
      size="lg"
      show={showModal}
      dismissible
      onClose={toggleModal}
    >
      <Modal.Header>
        <div className="flex items-center gap-2 py-3 font-bold modal-header">
          {modalMode === "add"
            ? "Ajouter une nouvelle grammaire"
            : modalMode === "edit"
            ? "Modifier la grammaire"
            : null}
        </div>
      </Modal.Header>
      <Modal.Body>
        <form className="modal z-30 w-full" onSubmit={handleSubmit}>
          <div className="flex w-full justify-between gap-3">
            <div className="w-full">
              <label htmlFor="formContext">Context</label>
              <input
                type="text"
                id="formContext"
                name="context"
                placeholder="Context"
                onChange={handleChange}
                value={formData.context}
              />
            </div>
            <div className="w-full">
              <label htmlFor="formLang">Langue</label>
              <select
                id="formLang"
                disabled={modalMode === "edit" ? true : false}
                name="lang"
                value={formData.lang}
                onChange={handleChange}
              >
                <option value="fr">Français</option>
                <option value="en">Anglais</option>
                <option value="ar">Arabe</option>
              </select>
            </div>
          </div>
          <div className="w-full">
            <label htmlFor="formTypeGrammatical">Type Grammatical</label>
            <input
              type="text"
              id="formTypeGrammatical"
              name="TypeGrammatical"
              placeholder="Type Grammatical"
              onChange={handleChange}
              value={formData.TypeGrammatical}
            />
          </div>
          <div className="w-full">
            <label htmlFor="formExample">Example</label>
            <textarea
              name="Example"
              id="formExample"
              cols="30"
              rows="3"
              placeholder="Grammaire example..."
              onChange={handleChange}
              value={formData.Example}
            ></textarea>
          </div>
          <div>
            <button className="w-32" type="submit">
              {modalMode === "add"
                ? "Ajouter"
                : modalMode === "edit"
                ? "Modifier"
                : null}
            </button>
          </div>

          <div></div>
        </form>
      </Modal.Body>
    </Modal>
  );
};
