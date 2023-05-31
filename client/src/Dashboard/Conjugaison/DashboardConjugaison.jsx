import React, { useRef, useState } from "react";
import { FaEdit, FaPlusCircle } from "react-icons/fa";
import { BiSearchAlt } from "react-icons/bi";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { Modal } from "flowbite-react";
import {
  createConjugaison,
  deleteConjugaison,
  getConjugaisonList,
  updateConjugaison,
} from "../../api";
import { AiFillDelete } from "react-icons/ai";

const DashboardConjugaison = () => {
  const [lang, setLang] = useState("fr");

  const [formData, setFormData] = useState({
    context: "",
    temps: "présent",
    je: "",
    tu: "",
    il: "",
    elle: "",
    nous: "",
    vous: "",
    ils: "",
    elles: "",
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

  const clearForm = () => {
    setFormData({
      context: "",
      temps: "",
      je: "",
      tu: "",
      il: "",
      elle: "",
      nous: "",
      vous: "",
      ils: "",
      elles: "",
      lang: "fr",
    });
  };

  const toggleModal = (mode) => {
    if (mode === "add" || mode === "edit") {
      setModalMode(mode);
    } else {
      setModalMode(null);
    }
    if (showModal) {
      setFormData({
        context: "",
        temps: "",
        je: "",
        tu: "",
        il: "",
        elle: "",
        nous: "",
        vous: "",
        ils: "",
        elles: "",
        lang: "fr",
      });
    }
    setShowModal(!showModal);
  };

  const queryClient = useQueryClient();
  const { data: Conjugaison } = useQuery("Conjugaison", getConjugaisonList);

  const getConjugaisonMutation = useMutation(getConjugaisonList, {
    onSuccess: () => {
      queryClient.invalidateQueries("Conjugaison");
    },
  });

  const deleteConjugaisonMutation = useMutation(deleteConjugaison, {
    onSuccess: () => {
      queryClient.invalidateQueries("Conjugaison");
    },
  });
  const createConjugaisonMutation = useMutation(createConjugaison, {
    onSuccess: () => {
      queryClient.invalidateQueries("Conjugaison");
    },
  });
  const updateConjugaisonMutation = useMutation(updateConjugaison, {
    onSuccess: () => {
      queryClient.invalidateQueries("Conjugaison");
    },
  });

  return (
    <div className="conjugaison-container" ref={rootRef}>
      <h1>Conjugaison</h1>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div>
            <label htmlFor="lang">Sélectionner la langue</label>
            <select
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
            onClick={() => getConjugaisonMutation.mutate()}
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
        {Conjugaison ? (
          <table>
            <thead>
              <tr>
                <th>Context</th>
                <th>temps</th>
                <th>{lang === "en" ? "i" : "je"}</th>
                <th>{lang === "en" ? "you_s" : "tu"}</th>
                <th>{lang === "en" ? "he" : "il"}</th>
                <th>{lang === "en" ? "she" : "elle"}</th>
                <th>{lang === "en" ? "we" : "nous"}</th>
                <th>{lang === "en" ? "you_p" : "vous"}</th>
                <th>{lang === "en" ? "it" : "ils"}</th>
                <th>{lang === "en" ? "they" : "elles"}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <ConjugaisonRows
                lang={lang}
                data={Conjugaison[lang] || []}
                deleteConjugaisonMutation={deleteConjugaisonMutation}
                toggleModal={toggleModal}
                setFormData={setFormData}
              />
            </tbody>
          </table>
        ) : (
          <p>No Data found</p>
        )}
      </div>
      <ConjugaisonModal
        showModal={showModal}
        handleChange={handleChange}
        formData={formData}
        rootRef={rootRef}
        createConjugaisonMutation={createConjugaisonMutation}
        updateConjugaisonMutation={updateConjugaisonMutation}
        toggleModal={toggleModal}
        modalMode={modalMode}
        clearForm={clearForm}
      />
    </div>
  );
};

export default DashboardConjugaison;

const ConjugaisonRows = ({
  lang,
  data,
  deleteConjugaisonMutation,
  toggleModal,
  setFormData,
}) => {
  return data.map((c) => (
    <tr>
      <td>{c.context}</td>
      <td>{c.temps}</td>
      <td>{c.je}</td>
      <td>{c.tu}</td>
      <td>{c.il}</td>
      <td>{c.elle}</td>
      <td>{c.nous}</td>
      <td>{c.vous}</td>
      <td>{c.ils}</td>
      <td>{c.elles}</td>
      <td>
        <div className="flex gap-2">
          <button
            className="iconBtn flex gap-2"
            onClick={() => {
              toggleModal("edit");
              setFormData({ ...c, lang });
            }}
          >
            <FaEdit />
          </button>
          <button
            className="iconBtn flex gap-2"
            onClick={() =>
              deleteConjugaisonMutation.mutate({ lang, id: c._id })
            }
          >
            <AiFillDelete />
          </button>
        </div>
      </td>
    </tr>
  ));
};

const ConjugaisonModal = ({
  showModal,
  toggleModal,
  handleChange,
  formData,
  rootRef,
  createConjugaisonMutation,
  updateConjugaisonMutation,
  modalMode,
  clearForm,
}) => {
  const tenseOption = {
    present: ["présent"],
    passe: [
      "passé composé",
      "imparfait",
      "passé simple",
      "plus-que-parfait",
      "passé antérieur",
    ],
    futur: ["futur simple", "futur antérieur"],
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log(formData);
    if (modalMode === "add") {
      createConjugaisonMutation.mutate({ formData });
    } else if (modalMode === "edit") {
      updateConjugaisonMutation.mutate({ formData, id: formData._id });
    }
    toggleModal();
    clearForm();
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
            ? "Ajouter une nouvelle conjugaison"
            : modalMode === "edit"
            ? "Modifier la conjugaison"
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
              <label htmlFor="formTemps">Langue</label>
              <select
                name="lang"
                disabled={modalMode === "edit" ? true : false}
                value={formData.lang}
                onChange={handleChange}
              >
                <option value="fr">Français</option>
                <option value="en">Anglais</option>
                <option value="ar">Arabe</option>
              </select>
            </div>
          </div>

          <div>
            <div className="w-full">
              <label htmlFor="formTemps">Temps</label>
              <select
                id="formTemps"
                value={formData.temps}
                name="temps"
                onChange={handleChange}
              >
                {Object.keys(tenseOption).map((tense) => (
                  <optgroup className="my-2" label={tense.toUpperCase()}>
                    {tenseOption[tense].map((t, index) => (
                      <option key={index} value={t}>
                        {t}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </div>

          <div className="flex w-full justify-between gap-3">
            <div className="w-full">
              <label htmlFor="a1">{formData.lang === "en" ? "i" : "je"}</label>
              <input
                type="text"
                id="a1"
                name="je"
                placeholder={formData.lang === "en" ? "i" : "je"}
                onChange={handleChange}
                value={formData.je}
              />
            </div>

            <div className="w-full">
              <label htmlFor="a1">
                {formData.lang === "en" ? "you_s" : "tu"}
              </label>
              <input
                type="text"
                id="a2"
                name="tu"
                placeholder={formData.lang === "en" ? "you_s" : "tu"}
                onChange={handleChange}
                value={formData.tu}
              />
            </div>
          </div>

          <div className="flex w-full justify-between gap-3">
            <div className="w-full">
              <label htmlFor="a1">{formData.lang === "en" ? "he" : "il"}</label>
              <input
                type="text"
                id="a3"
                name="il"
                placeholder={formData.lang === "en" ? "he" : "il"}
                onChange={handleChange}
                value={formData.il}
              />
            </div>

            <div className="w-full">
              <label htmlFor="a1">
                {formData.lang === "en" ? "she" : "elle"}
              </label>
              <input
                type="text"
                id="a4"
                name="elle"
                placeholder={formData.lang === "en" ? "she" : "elle"}
                onChange={handleChange}
                value={formData.elle}
              />
            </div>
          </div>

          <div className="flex w-full justify-between gap-3">
            <div className="w-full">
              <label htmlFor="a1">
                {formData.lang === "en" ? "we" : "nous"}
              </label>
              <input
                type="text"
                id="a5"
                name="nous"
                placeholder={formData.lang === "en" ? "we" : "nous"}
                onChange={handleChange}
                value={formData.nous}
              />
            </div>

            <div className="w-full">
              <label htmlFor="a1">
                {formData.lang === "en" ? "you_p" : "vous"}
              </label>
              <input
                type="text"
                id="a6"
                name="vous"
                placeholder={formData.lang === "en" ? "you_p" : "vous"}
                onChange={handleChange}
                value={formData.vous}
              />
            </div>
          </div>

          <div className="flex w-full justify-between gap-3">
            <div className="w-full">
              <label htmlFor="a1">
                {formData.lang === "en" ? "it" : "ils "}
              </label>
              <input
                type="text"
                id="a7"
                name="ils"
                placeholder={formData.lang === "en" ? "it" : "ils"}
                onChange={handleChange}
                value={formData.ils}
              />
            </div>

            <div className="w-full">
              <label htmlFor="a1">
                {formData.lang === "en" ? "they" : "elles"}
              </label>
              <input
                type="text"
                id="a8"
                name="elles"
                placeholder={formData.lang === "en" ? "they" : "elles"}
                onChange={handleChange}
                value={formData.elles}
              />
            </div>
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
