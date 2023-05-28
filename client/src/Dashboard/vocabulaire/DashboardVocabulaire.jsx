import React, { useRef, useState } from "react";
import { FaEdit, FaPlusCircle } from "react-icons/fa";
import { BiSearchAlt } from "react-icons/bi";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { Modal } from "flowbite-react";
import {
  getVocabulaireList,
  updateVocabulaire,
  createVocabulaire,
  deleteVocabulaire,
} from "../../api";
import { AiFillDelete } from "react-icons/ai";

const DashboardVocabulaire = () => {
  const [lang, setLang] = useState("fr");

  const [formData, setFormData] = useState({
    context: "",
    Definition: "",
    Synonyme: "",
    Examples: "",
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
        Definition: "",
        Synonyme: "",
        Examples: "",
        lang: "fr",
      });
    }
  };

  const queryClient = useQueryClient();
  const { data: Vocabulaire } = useQuery("Vocabulaire", getVocabulaireList);

  const getVocabulaireMutation = useMutation(getVocabulaireList, {
    onSuccess: () => {
      queryClient.invalidateQueries("Vocabulaire");
    },
  });

  const deleteVocabulaireMutation = useMutation(deleteVocabulaire, {
    onSuccess: () => {
      queryClient.invalidateQueries("Vocabulaire");
    },
  });
  const createVocabulaireMutation = useMutation(createVocabulaire, {
    onSuccess: () => {
      queryClient.invalidateQueries("Vocabulaire");
    },
  });
  const updateVocabulaireMutation = useMutation(updateVocabulaire, {
    onSuccess: () => {
      queryClient.invalidateQueries("Vocabulaire");
    },
  });

  return (
    <div className="conjugaison-container" ref={rootRef}>
      <h1>Vocabulaire</h1>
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
            onClick={() => getVocabulaireMutation.mutate()}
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
        {Vocabulaire ? (
          <table>
            <thead>
              <tr>
                <th>Context</th>
                <th>Definition</th>
                <th>Synonyme</th>
                <th>Example</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <VocabulaireRows
                lang={lang}
                data={Vocabulaire[lang]}
                deleteVocabulaireMutation={deleteVocabulaireMutation}
                toggleModal={toggleModal}
                setFormData={setFormData}
              />
            </tbody>
          </table>
        ) : (
          <p>No Data found</p>
        )}
      </div>
      <VocabulaireModal
        showModal={showModal}
        handleChange={handleChange}
        formData={formData}
        rootRef={rootRef}
        createVocabulaireMutation={createVocabulaireMutation}
        updateVocabulaireMutation={updateVocabulaireMutation}
        toggleModal={toggleModal}
        modalMode={modalMode}
      />
    </div>
  );
};

export default DashboardVocabulaire;

const VocabulaireRows = ({
  lang,
  data,
  deleteVocabulaireMutation,
  toggleModal,
  setFormData,
}) => {
  return data.map((v) => (
    <tr>
      <td>{v.context}</td>
      <td>{v.Definition}</td>
      <td>{v.Synonyme}</td>
      <td>{v.Examples}</td>
      <td>
        <div className="flex gap-2">
          <button
            className="iconBtn flex gap-2"
            onClick={() => {
              toggleModal("edit");
              setFormData({ ...v, lang });
            }}
          >
            <FaEdit />
          </button>
          <button
            className="iconBtn flex gap-2"
            onClick={() =>
              deleteVocabulaireMutation.mutate({ lang, id: v._id })
            }
          >
            <AiFillDelete />
          </button>
        </div>
      </td>
    </tr>
  ));
};

const VocabulaireModal = ({
  showModal,
  toggleModal,
  handleChange,
  formData,
  rootRef,
  createVocabulaireMutation,
  updateVocabulaireMutation,
  modalMode,
}) => {
  console.log(formData);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (modalMode === "add") {
      createVocabulaireMutation.mutate({ formData });
    } else if (modalMode === "edit") {
      updateVocabulaireMutation.mutate({ formData, id: formData._id });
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
            ? "Ajouter une nouvelle vocabulaire"
            : modalMode === "edit"
            ? "Modifier la vocabulaire"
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
          <div className="flex w-full justify-between gap-3">
            <div className="w-full">
              <label htmlFor="formDefinition">Definition</label>
              <input
                type="text"
                id="formDefinition"
                name="Definition"
                placeholder="Definition"
                onChange={handleChange}
                value={formData.Definition}
              />
            </div>
            <div className="w-full">
              <label htmlFor="formSynonyme">Synonyme</label>
              <input
                type="text"
                id="formSynonyme"
                name="Synonyme"
                placeholder="Synonyme"
                onChange={handleChange}
                value={formData.Synonyme}
              />
            </div>
          </div>
          <div className="w-full">
            <label htmlFor="formExample">Example</label>
            <textarea
              name="Examples"
              id="formExample"
              cols="30"
              rows="3"
              placeholder="Vocabulaire example..."
              onChange={handleChange}
              value={formData.Examples}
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
