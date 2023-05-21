const ErrorResponse = require("../utils/errorResponse");
const Grammaire_en = require("../models/Grammaire_en");
const Grammaire_ar = require("../models/Grammaire_ar");
const Grammaire_fr = require("../models/Grammaire_fr");
const Grammaire_de = require("../models/Grammaire_de");
const Grammaire_es = require("../models/Grammaire_es");
const Notfound = require("../models/Notfound");

const getGrammaire = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  try {
    let grammaire;
    if (lang === "en") {
      grammaire = await Grammaire_en.find().sort({ _id: -1 });
    } else if (lang === "ar") {
      grammaire = await Grammaire_ar.find().sort({ _id: -1 });
    } else if (lang === "fr") {
      grammaire = await Grammaire_fr.find().sort({ _id: -1 });
    } else if (lang === "de") {
      grammaire = await Grammaire_de.find().sort({ _id: -1 });
    } else if (lang === "es") {
      grammaire = await Grammaire_es.find().sort({ _id: -1 });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (grammaire)
      return res.status(200).json({
        success: true,
        data: grammaire,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};

const createGrammaire = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  try {
    let grammaire;
    if (lang === "en") {
      const newgrammaire = new Grammaire_en({ ...req.body });
      grammaire = await newgrammaire.save();
      await Notfound.findOneAndDelete(
        {
          context: grammaire.context,
          language: "en",
          type: "grammaire",
        },
        { new: true }
      );
    } else if (lang === "ar") {
      const newgrammaire = new Grammaire_ar({ ...req.body });
      grammaire = await newgrammaire.save();
      await Notfound.findOneAndDelete(
        {
          context: grammaire.context,
          language: "ar",
          type: "grammaire",
        },
        { new: true }
      );
    } else if (lang === "fr") {
      const newgrammaire = new Grammaire_fr({ ...req.body });
      grammaire = await newgrammaire.save();
      await Notfound.findOneAndDelete(
        {
          context: grammaire.context,
          language: "fr",
          type: "grammaire",
        },
        { new: true }
      );
    } else if (lang === "de") {
      const newgrammaire = new Grammaire_de({ ...req.body });
      grammaire = await newgrammaire.save();
      await Notfound.findOneAndDelete(
        {
          context: grammaire.context,
          language: "de",
          type: "grammaire",
        },
        { new: true }
      );
    } else if (lang === "es") {
      const newgrammaire = new Grammaire_es({ ...req.body });
      grammaire = await newgrammaire.save();
      await Notfound.findOneAndDelete(
        {
          context: grammaire.context,
          language: "es",
          type: "grammaire",
        },
        { new: true }
      );
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (grammaire)
      return res.status(200).json({
        success: true,
        data: grammaire,
      });
    else return next(new ErrorResponse("Couldn't add new grammaire", 500));
  } catch (error) {
    return next(error);
  }
};

const updateGrammaire = async (req, res, next) => {
  const { lang, id } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));
  if (!id) return next(new ErrorResponse("Please provide grammaire id", 400));
  try {
    let grammaire;
    if (lang === "en") {
      grammaire = await Grammaire_en.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "en",
            type: "grammaire",
          },
          { new: true }
        );
      }
    } else if (lang === "ar") {
      grammaire = await Grammaire_ar.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "ar",
            type: "grammaire",
          },
          { new: true }
        );
      }
    } else if (lang === "fr") {
      grammaire = await Grammaire_fr.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "fr",
            type: "grammaire",
          },
          { new: true }
        );
      }
    } else if (lang === "de") {
      grammaire = await Grammaire_de.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "de",
            type: "grammaire",
          },
          { new: true }
        );
      }
    } else if (lang === "es") {
      grammaire = await Grammaire_es.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "es",
            type: "grammaire",
          },
          { new: true }
        );
      }
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (grammaire)
      return res.status(200).json({
        success: true,
        data: grammaire,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};

const deleteGrammaire = async (req, res, next) => {
  const { lang, id } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));
  if (!id) return next(new ErrorResponse("Please provide grammaire id", 400));

  try {
    let grammaire;
    if (lang === "en") {
      grammaire = await Grammaire_en.findByIdAndDelete(id, { new: true });
    } else if (lang === "ar") {
      grammaire = await Grammaire_ar.findByIdAndDelete(id, { new: true });
    } else if (lang === "fr") {
      grammaire = await Grammaire_fr.findByIdAndDelete(id, { new: true });
    } else if (lang === "de") {
      grammaire = await Grammaire_de.findByIdAndDelete(id, { new: true });
    } else if (lang === "es") {
      grammaire = await Grammaire_es.findByIdAndDelete(id, { new: true });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (grammaire)
      return res.status(200).json({
        success: true,
        data: grammaire,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};

const getGrammaireByContext = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  const { context } = req.body;

  if (!context) return next(new ErrorResponse("Please provide a context", 400));

  try {
    let grammaire;
    if (lang === "en") {
      grammaire = await Grammaire_en.findOne({ context });
    } else if (lang === "ar") {
      grammaire = await Grammaire_ar.findOne({ context });
    } else if (lang === "fr") {
      grammaire = await Grammaire_fr.findOne({ context });
    } else if (lang === "de") {
      grammaire = await Grammaire_de.findOne({ context });
    } else if (lang === "es") {
      grammaire = await Grammaire_es.findOne({ context });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (grammaire)
      return res.status(200).json({
        success: true,
        data: grammaire,
      });
    else {
      const ntfnd = await Notfound.find({
        context,
        language: lang,
        type: "grammaire",
      });
      if (Array.isArray(ntfnd) && ntfnd.length === 0) {
        const notfounditem = new Notfound({
          context,
          language: lang,
          type: "grammaire",
        });
        await notfounditem.save();
      }

      let similar = [];
      if (lang === "en") {
        similar = await Grammaire_en.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "ar") {
        similar = await Grammaire_ar.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "fr") {
        similar = await Grammaire_fr.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "de") {
        similar = await Grammaire_de.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "es") {
        similar = await Grammaire_es.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      }

      similar = similar.map((s) => s.context);
      similar = [...new Set(similar)];
      return res.status(404).json({
        success: false,
        error: "No data found",
        data: similar,
      });
    }
  } catch (error) {
    return next(error);
  }
};

const getGrammaireNoSearch = async (req, res, next) => {
  const { pagenumber, perpage, lang } = req.params;

  try {
    const itemsperpage = perpage || 20;
    let total;
    if (lang === "en") {
      total = await Grammaire_en.find().count();
    } else if (lang === "ar") {
      total = await Grammaire_ar.find().count();
    } else if (lang === "fr") {
      total = await Grammaire_fr.find().count();
    } else if (lang === "de") {
      total = await Grammaire_de.find().count();
    } else if (lang === "es") {
      total = await Grammaire_es.find().count();
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }
    const pages = Math.ceil(total / itemsperpage);
    const page = pagenumber || 1;
    const startfrom = (page - 1) * itemsperpage;

    let data;
    if (lang === "en") {
      data = await Grammaire_en.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "ar") {
      data = await Grammaire_ar.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "fr") {
      data = await Grammaire_fr.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "de") {
      data = await Grammaire_de.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "es") {
      data = await Grammaire_es.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    return res.status(200).json({
      success: true,
      data,
      pages,
    });
  } catch (error) {
    return next(error);
  }
};

const getGrammaireSearch = async (req, res, next) => {
  const { pagenumber, perpage, lang } = req.params;
  const { context } = req.body;

  try {
    const rgx = new RegExp(context || "", "i");
    const itemsperpage = perpage || 20;
    let total;
    if (lang === "en") {
      total = await Grammaire_en.find({ context: { $regex: rgx } }).count();
    } else if (lang === "ar") {
      total = await Grammaire_ar.find({ context: { $regex: rgx } }).count();
    } else if (lang === "fr") {
      total = await Grammaire_fr.find({ context: { $regex: rgx } }).count();
    } else if (lang === "de") {
      total = await Grammaire_de.find({ context: { $regex: rgx } }).count();
    } else if (lang === "es") {
      total = await Grammaire_es.find({ context: { $regex: rgx } }).count();
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }
    const pages = Math.ceil(total / itemsperpage);
    const page = pagenumber || 1;
    const startfrom = (page - 1) * itemsperpage;

    let data;
    if (lang === "en") {
      data = await Grammaire_en.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "ar") {
      data = await Grammaire_ar.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "fr") {
      data = await Grammaire_fr.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "de") {
      data = await Grammaire_de.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "es") {
      data = await Grammaire_es.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    return res.status(200).json({
      success: true,
      data,
      pages,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getGrammaireByContext,
};
