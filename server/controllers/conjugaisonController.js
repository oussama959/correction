const ErrorResponse = require("../utils/errorResponse");
const Conjugaison_en = require("../models/Conjugaison_en");
const Conjugaison_ar = require("../models/Conjugaison_ar");
const Conjugaison_fr = require("../models/Conjugaison_fr");
const Conjugaison_de = require("../models/Conjugaison_de");
const Conjugaison_es = require("../models/Conjugaison_es");
const Notfound = require("../models/Notfound");

const getConjugaison = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  try {
    let conjugaison;
    if (lang === "en") {
      conjugaison = await Conjugaison_en.find().sort({ _id: -1 });
    } else if (lang === "ar") {
      conjugaison = await Conjugaison_ar.find().sort({ _id: -1 });
    } else if (lang === "fr") {
      conjugaison = await Conjugaison_fr.find().sort({ _id: -1 });
    } else if (lang === "de") {
      conjugaison = await Conjugaison_de.find().sort({ _id: -1 });
    } else if (lang === "es") {
      conjugaison = await Conjugaison_es.find().sort({ _id: -1 });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (conjugaison)
      return res.status(200).json({
        success: true,
        data: conjugaison,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};

const createConjugaison = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  try {
    let conjugaison;
    if (lang === "en") {
      const newconjugaison = new Conjugaison_en({ ...req.body });
      conjugaison = await newconjugaison.save();
      await Notfound.findOneAndDelete(
        {
          context: conjugaison.context,
          language: "en",
          type: "conjugaison",
        },
        { new: true }
      );
    } else if (lang === "ar") {
      const newconjugaison = new Conjugaison_ar({ ...req.body });
      conjugaison = await newconjugaison.save();
      await Notfound.findOneAndDelete(
        {
          context: conjugaison.context,
          language: "ar",
          type: "conjugaison",
        },
        { new: true }
      );
    } else if (lang === "fr") {
      const newconjugaison = new Conjugaison_fr({ ...req.body });
      conjugaison = await newconjugaison.save();
      await Notfound.findOneAndDelete(
        {
          context: conjugaison.context,
          language: "fr",
          type: "conjugaison",
        },
        { new: true }
      );
    } else if (lang === "de") {
      const newconjugaison = new Conjugaison_de({ ...req.body });
      conjugaison = await newconjugaison.save();
      await Notfound.findOneAndDelete(
        {
          context: conjugaison.context,
          language: "de",
          type: "conjugaison",
        },
        { new: true }
      );
    } else if (lang === "es") {
      const newconjugaison = new Conjugaison_es({ ...req.body });
      conjugaison = await newconjugaison.save();
      await Notfound.findOneAndDelete(
        {
          context: conjugaison.context,
          language: "es",
          type: "conjugaison",
        },
        { new: true }
      );
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (conjugaison)
      return res.status(200).json({
        success: true,
        data: conjugaison,
      });
    else return next(new ErrorResponse("Couldn't add new conjugaison", 500));
  } catch (error) {
    return next(error);
  }
};

const updateConjugaison = async (req, res, next) => {
  const { lang, id } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));
  if (!id) return next(new ErrorResponse("Please provide conjugaison id", 400));
  try {
    let conjugaison;
    if (lang === "en") {
      conjugaison = await Conjugaison_en.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "en",
            type: "conjugaison",
          },
          { new: true }
        );
      }
    } else if (lang === "ar") {
      conjugaison = await Conjugaison_ar.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "ar",
            type: "conjugaison",
          },
          { new: true }
        );
      }
    } else if (lang === "fr") {
      conjugaison = await Conjugaison_fr.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "fr",
            type: "conjugaison",
          },
          { new: true }
        );
      }
    } else if (lang === "de") {
      conjugaison = await Conjugaison_de.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "de",
            type: "conjugaison",
          },
          { new: true }
        );
      }
    } else if (lang === "es") {
      conjugaison = await Conjugaison_es.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "es",
            type: "conjugaison",
          },
          { new: true }
        );
      }
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (conjugaison)
      return res.status(200).json({
        success: true,
        data: conjugaison,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};

const deleteConjugaison = async (req, res, next) => {
  const { lang, id } = req.params;

  if (!lang) return next(new ErrorResponse("Please provide language", 400));
  if (!id) return next(new ErrorResponse("Please provide conjugaison id", 400));

  try {
    let conjugaison;
    if (lang === "en") {
      conjugaison = await Conjugaison_en.findByIdAndDelete(id, { new: true });
    } else if (lang === "ar") {
      conjugaison = await Conjugaison_ar.findByIdAndDelete(id, { new: true });
    } else if (lang === "fr") {
      conjugaison = await Conjugaison_fr.findByIdAndDelete(id, { new: true });
    } else if (lang === "de") {
      conjugaison = await Conjugaison_de.findByIdAndDelete(id, { new: true });
    } else if (lang === "es") {
      conjugaison = await Conjugaison_es.findByIdAndDelete(id, { new: true });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (conjugaison)
      return res.status(200).json({
        success: true,
        data: conjugaison,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};

const getConjugaisonByContext = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  let { context, temps } = req.body;

  console.log(context, temps);

  if (!context) return next(new ErrorResponse("Please provide a context", 400));

  try {
    let conjugaison;
    if (lang === "en") {
      conjugaison = await Conjugaison_en.find({ context, temps });
    } else if (lang === "ar") {
      conjugaison = await Conjugaison_ar.find({ context, temps });
    } else if (lang === "fr") {
      conjugaison = await Conjugaison_fr.find({ context, temps });
    } else if (lang === "de") {
      conjugaison = await Conjugaison_de.find({ context, temps });
    } else if (lang === "es") {
      conjugaison = await Conjugaison_es.find({ context, temps });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (Array.isArray(conjugaison) && conjugaison.length !== 0) {
      for (let i = 0; i < conjugaison.length; i++) {
        console.log(conjugaison[i]);
      }
      return res.status(200).json({
        success: true,
        data: conjugaison,
      });
    } else {
      const ntfnd = await Notfound.find({
        context,
        language: lang,
        type: "conjugaison",
      });
      if (Array.isArray(ntfnd) && ntfnd.length === 0) {
        const notfounditem = new Notfound({
          context,
          language: lang,
          type: "conjugaison",
        });
        await notfounditem.save();
      }

      let similar = [];
      if (lang === "en") {
        similar = await Conjugaison_en.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "ar") {
        similar = await Conjugaison_ar.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "fr") {
        similar = await Conjugaison_fr.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "de") {
        similar = await Conjugaison_de.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "es") {
        similar = await Conjugaison_es.find(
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

const getConjugaisonNoSearch = async (req, res, next) => {
  const { pagenumber, perpage, lang } = req.params;

  try {
    const itemsperpage = perpage || 20;
    let total;
    if (lang === "en") {
      total = await Conjugaison_en.find().count();
    } else if (lang === "ar") {
      total = await Conjugaison_ar.find().count();
    } else if (lang === "fr") {
      total = await Conjugaison_fr.find().count();
    } else if (lang === "de") {
      total = await Conjugaison_de.find().count();
    } else if (lang === "es") {
      total = await Conjugaison_es.find().count();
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
      data = await Conjugaison_en.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "ar") {
      data = await Conjugaison_ar.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "fr") {
      data = await Conjugaison_fr.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "de") {
      data = await Conjugaison_de.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "es") {
      data = await Conjugaison_es.find()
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

const getConjugaisonSearch = async (req, res, next) => {
  const { pagenumber, perpage, lang } = req.params;
  const { context } = req.body;

  try {
    const rgx = new RegExp(context || "", "i");
    const itemsperpage = perpage || 20;
    let total;
    if (lang === "en") {
      total = await Conjugaison_en.find({ context: { $regex: rgx } }).count();
    } else if (lang === "ar") {
      total = await Conjugaison_ar.find({ context: { $regex: rgx } }).count();
    } else if (lang === "fr") {
      total = await Conjugaison_fr.find({ context: { $regex: rgx } }).count();
    } else if (lang === "de") {
      total = await Conjugaison_de.find({ context: { $regex: rgx } }).count();
    } else if (lang === "es") {
      total = await Conjugaison_es.find({ context: { $regex: rgx } }).count();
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
      data = await Conjugaison_en.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "ar") {
      data = await Conjugaison_ar.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "fr") {
      data = await Conjugaison_fr.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "de") {
      data = await Conjugaison_de.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "es") {
      data = await Conjugaison_es.find({ context: { $regex: rgx } })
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
  getConjugaisonByContext,
};
