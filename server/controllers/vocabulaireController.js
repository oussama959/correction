const ErrorResponse = require("../utils/errorResponse");
const Vocabulaire_en = require("../models/Vocabulaire_en");
const Vocabulaire_ar = require("../models/Vocabulaire_ar");
const Vocabulaire_fr = require("../models/Vocabulaire_fr");
const Vocabulaire_de = require("../models/Vocabulaire_de");
const Vocabulaire_es = require("../models/Vocabulaire_es");
const Notfound = require("../models/Notfound");

exports.getVocabulaire = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  try {
    let vocabulaire;
    if (lang === "en") {
      vocabulaire = await Vocabulaire_en.find().sort({ _id: -1 });
    } else if (lang === "ar") {
      vocabulaire = await Vocabulaire_ar.find().sort({ _id: -1 });
    } else if (lang === "fr") {
      vocabulaire = await Vocabulaire_fr.find().sort({ _id: -1 });
    } else if (lang === "de") {
      vocabulaire = await Vocabulaire_de.find().sort({ _id: -1 });
    } else if (lang === "es") {
      vocabulaire = await Vocabulaire_es.find().sort({ _id: -1 });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (vocabulaire)
      return res.status(200).json({
        success: true,
        data: vocabulaire,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};
exports.createVocabulaire = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  try {
    let vocabulaire;
    if (lang === "en") {
      const newvocabulaire = new Vocabulaire_en({ ...req.body });
      vocabulaire = await newvocabulaire.save();
      await Notfound.findOneAndDelete(
        {
          context: vocabulaire.context,
          language: "en",
          type: "vocabulaire",
        },
        { new: true }
      );
    } else if (lang === "ar") {
      const newvocabulaire = new Vocabulaire_ar({ ...req.body });
      vocabulaire = await newvocabulaire.save();
      await Notfound.findOneAndDelete(
        {
          context: vocabulaire.context,
          language: "ar",
          type: "vocabulaire",
        },
        { new: true }
      );
    } else if (lang === "fr") {
      const newvocabulaire = new Vocabulaire_fr({ ...req.body });
      vocabulaire = await newvocabulaire.save();
      await Notfound.findOneAndDelete(
        {
          context: vocabulaire.context,
          language: "fr",
          type: "vocabulaire",
        },
        { new: true }
      );
    } else if (lang === "de") {
      const newvocabulaire = new Vocabulaire_de({ ...req.body });
      vocabulaire = await newvocabulaire.save();
      await Notfound.findOneAndDelete(
        {
          context: vocabulaire.context,
          language: "de",
          type: "vocabulaire",
        },
        { new: true }
      );
    } else if (lang === "es") {
      const newvocabulaire = new Vocabulaire_es({ ...req.body });
      vocabulaire = await newvocabulaire.save();
      await Notfound.findOneAndDelete(
        {
          context: vocabulaire.context,
          language: "es",
          type: "vocabulaire",
        },
        { new: true }
      );
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (vocabulaire)
      return res.status(200).json({
        success: true,
        data: vocabulaire,
      });
    else return next(new ErrorResponse("Couldn't add new vocabulaire", 500));
  } catch (error) {
    return next(error);
  }
};
exports.updateVocabulaire = async (req, res, next) => {
  const { lang, id } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));
  if (!id) return next(new ErrorResponse("Please provide vocabulaire id", 400));
  try {
    let vocabulaire;
    if (lang === "en") {
      vocabulaire = await Vocabulaire_en.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "en",
            type: "vocabulaire",
          },
          { new: true }
        );
      }
    } else if (lang === "ar") {
      vocabulaire = await Vocabulaire_ar.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "ar",
            type: "vocabulaire",
          },
          { new: true }
        );
      }
    } else if (lang === "fr") {
      vocabulaire = await Vocabulaire_fr.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "fr",
            type: "vocabulaire",
          },
          { new: true }
        );
      }
    } else if (lang === "de") {
      vocabulaire = await Vocabulaire_de.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "de",
            type: "vocabulaire",
          },
          { new: true }
        );
      }
    } else if (lang === "es") {
      vocabulaire = await Vocabulaire_es.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "es",
            type: "vocabulaire",
          },
          { new: true }
        );
      }
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (vocabulaire)
      return res.status(200).json({
        success: true,
        data: vocabulaire,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};
exports.deleteVocabulaire = async (req, res, next) => {
  const { lang, id } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));
  if (!id) return next(new ErrorResponse("Please provide vocabulaire id", 400));

  try {
    let vocabulaire;
    if (lang === "en") {
      vocabulaire = await Vocabulaire_en.findByIdAndDelete(id, { new: true });
    } else if (lang === "ar") {
      vocabulaire = await Vocabulaire_ar.findByIdAndDelete(id, { new: true });
    } else if (lang === "fr") {
      vocabulaire = await Vocabulaire_fr.findByIdAndDelete(id, { new: true });
    } else if (lang === "de") {
      vocabulaire = await Vocabulaire_de.findByIdAndDelete(id, { new: true });
    } else if (lang === "es") {
      vocabulaire = await Vocabulaire_es.findByIdAndDelete(id, { new: true });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (vocabulaire)
      return res.status(200).json({
        success: true,
        data: vocabulaire,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};

exports.getVocabulaireByContext = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  const { context } = req.body;
  if (!context) return next(new ErrorResponse("Please provide a context", 400));

  try {
    let vocabulaire;
    if (lang === "en") {
      vocabulaire = await Vocabulaire_en.findOne({ context });
    } else if (lang === "ar") {
      vocabulaire = await Vocabulaire_ar.findOne({ context });
    } else if (lang === "fr") {
      vocabulaire = await Vocabulaire_fr.findOne({ context });
    } else if (lang === "de") {
      vocabulaire = await Vocabulaire_de.findOne({ context });
    } else if (lang === "es") {
      vocabulaire = await Vocabulaire_es.findOne({ context });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (vocabulaire)
      return res.status(200).json({
        success: true,
        data: vocabulaire,
      });
    else {
      const ntfnd = await Notfound.find({
        context,
        language: lang,
        type: "vocabulaire",
      });
      if (Array.isArray(ntfnd) && ntfnd.length === 0) {
        const notfounditem = new Notfound({
          context,
          language: lang,
          type: "vocabulaire",
        });
        await notfounditem.save();
      }

      let similar = [];
      if (lang === "en") {
        similar = await Vocabulaire_en.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "ar") {
        similar = await Vocabulaire_ar.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "fr") {
        similar = await Vocabulaire_fr.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "de") {
        similar = await Vocabulaire_de.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "es") {
        similar = await Vocabulaire_es.find(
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

exports.getVocabulaireNoSearch = async (req, res, next) => {
  const { pagenumber, perpage, lang } = req.params;

  try {
    const itemsperpage = perpage || 20;
    let total;
    if (lang === "en") {
      total = await Vocabulaire_en.find().count();
    } else if (lang === "ar") {
      total = await Vocabulaire_ar.find().count();
    } else if (lang === "fr") {
      total = await Vocabulaire_fr.find().count();
    } else if (lang === "de") {
      total = await Vocabulaire_de.find().count();
    } else if (lang === "es") {
      total = await Vocabulaire_es.find().count();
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
      data = await Vocabulaire_en.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "ar") {
      data = await Vocabulaire_ar.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "fr") {
      data = await Vocabulaire_fr.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "de") {
      data = await Vocabulaire_de.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "es") {
      data = await Vocabulaire_es.find()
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

exports.getVocabulaireSearch = async (req, res, next) => {
  const { pagenumber, perpage, lang } = req.params;
  const { context } = req.body;

  try {
    const rgx = new RegExp(context || "", "i");
    const itemsperpage = perpage || 20;
    let total;
    if (lang === "en") {
      total = await Vocabulaire_en.find({ context: { $regex: rgx } }).count();
    } else if (lang === "ar") {
      total = await Vocabulaire_ar.find({ context: { $regex: rgx } }).count();
    } else if (lang === "fr") {
      total = await Vocabulaire_fr.find({ context: { $regex: rgx } }).count();
    } else if (lang === "de") {
      total = await Vocabulaire_de.find({ context: { $regex: rgx } }).count();
    } else if (lang === "es") {
      total = await Vocabulaire_es.find({ context: { $regex: rgx } }).count();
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
      data = await Vocabulaire_en.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "ar") {
      data = await Vocabulaire_ar.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "fr") {
      data = await Vocabulaire_fr.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "de") {
      data = await Vocabulaire_de.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "es") {
      data = await Vocabulaire_es.find({ context: { $regex: rgx } })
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
