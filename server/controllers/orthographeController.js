const ErrorResponse = require("../utils/errorResponse");
const Orthographe_en = require("../models/Orthographe_en");
const Orthographe_ar = require("../models/Orthographe_ar");
const Orthographe_fr = require("../models/Orthographe_fr");
const Orthographe_de = require("../models/Orthographe_de");
const Orthographe_es = require("../models/Orthographe_es");
const Notfound = require("../models/Notfound");

exports.getOrthographe = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  try {
    let orthographe;
    if (lang === "en") {
      orthographe = await Orthographe_en.find().sort({ _id: -1 });
    } else if (lang === "ar") {
      orthographe = await Orthographe_ar.find().sort({ _id: -1 });
    } else if (lang === "fr") {
      orthographe = await Orthographe_fr.find().sort({ _id: -1 });
    } else if (lang === "de") {
      orthographe = await Orthographe_de.find().sort({ _id: -1 });
    } else if (lang === "es") {
      orthographe = await Orthographe_es.find().sort({ _id: -1 });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (orthographe)
      return res.status(200).json({
        success: true,
        data: orthographe,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};
exports.createOrthographe = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  try {
    let orthographe;
    if (lang === "en") {
      const neworthographe = new Orthographe_en({ ...req.body });
      orthographe = await neworthographe.save();
      await Notfound.findOneAndDelete(
        {
          context: orthographe.context,
          language: "en",
          type: "orthographe",
        },
        { new: true }
      );
    } else if (lang === "ar") {
      const neworthographe = new Orthographe_ar({ ...req.body });
      orthographe = await neworthographe.save();
      await Notfound.findOneAndDelete(
        {
          context: orthographe.context,
          language: "ar",
          type: "orthographe",
        },
        { new: true }
      );
    } else if (lang === "fr") {
      const neworthographe = new Orthographe_fr({ ...req.body });
      orthographe = await neworthographe.save();
      await Notfound.findOneAndDelete(
        {
          context: orthographe.context,
          language: "fr",
          type: "orthographe",
        },
        { new: true }
      );
    } else if (lang === "de") {
      const neworthographe = new Orthographe_de({ ...req.body });
      orthographe = await neworthographe.save();
      await Notfound.findOneAndDelete(
        {
          context: orthographe.context,
          language: "de",
          type: "orthographe",
        },
        { new: true }
      );
    } else if (lang === "es") {
      const neworthographe = new Orthographe_es({ ...req.body });
      orthographe = await neworthographe.save();
      await Notfound.findOneAndDelete(
        {
          context: orthographe.context,
          language: "es",
          type: "orthographe",
        },
        { new: true }
      );
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (orthographe)
      return res.status(200).json({
        success: true,
        data: orthographe,
      });
    else return next(new ErrorResponse("Couldn't add new orthographe", 500));
  } catch (error) {
    return next(error);
  }
};
exports.updateOrthographe = async (req, res, next) => {
  const { lang, id } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));
  if (!id) return next(new ErrorResponse("Please provide orthographe id", 400));
  try {
    let orthographe;
    if (lang === "en") {
      orthographe = await Orthographe_en.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "en",
            type: "orthographe",
          },
          { new: true }
        );
      }
    } else if (lang === "ar") {
      orthographe = await Orthographe_ar.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "ar",
            type: "orthographe",
          },
          { new: true }
        );
      }
    } else if (lang === "fr") {
      orthographe = await Orthographe_fr.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "fr",
            type: "orthographe",
          },
          { new: true }
        );
      }
    } else if (lang === "de") {
      orthographe = await Orthographe_de.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "de",
            type: "orthographe",
          },
          { new: true }
        );
      }
    } else if (lang === "es") {
      orthographe = await Orthographe_es.findByIdAndUpdate(
        id,
        { ...req.body },
        { new: true }
      );
      if (req.body?.context) {
        await Notfound.findOneAndDelete(
          {
            context: req.body.context,
            language: "es",
            type: "orthographe",
          },
          { new: true }
        );
      }
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (orthographe)
      return res.status(200).json({
        success: true,
        data: orthographe,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};
exports.deleteOrthographe = async (req, res, next) => {
  const { lang, id } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));
  if (!id) return next(new ErrorResponse("Please provide orthographe id", 400));

  try {
    let orthographe;
    if (lang === "en") {
      orthographe = await Orthographe_en.findByIdAndDelete(id, { new: true });
    } else if (lang === "ar") {
      orthographe = await Orthographe_ar.findByIdAndDelete(id, { new: true });
    } else if (lang === "fr") {
      orthographe = await Orthographe_fr.findByIdAndDelete(id, { new: true });
    } else if (lang === "de") {
      orthographe = await Orthographe_de.findByIdAndDelete(id, { new: true });
    } else if (lang === "es") {
      orthographe = await Orthographe_es.findByIdAndDelete(id, { new: true });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (orthographe)
      return res.status(200).json({
        success: true,
        data: orthographe,
      });
    else return next(new ErrorResponse("No data found", 404));
  } catch (error) {
    return next(error);
  }
};

exports.getOrthographeByContext = async (req, res, next) => {
  const { lang } = req.params;
  if (!lang) return next(new ErrorResponse("Please provide language", 400));

  const { context } = req.body;
  if (!context) return next(new ErrorResponse("Please provide a context", 400));

  console.log(lang, context);

  try {
    let orthographe;
    if (lang === "en") {
      orthographe = await Orthographe_en.findOne({ context });
    } else if (lang === "ar") {
      orthographe = await Orthographe_ar.findOne({ context });
    } else if (lang === "fr") {
      orthographe = await Orthographe_fr.findOne({ context });
    } else if (lang === "de") {
      orthographe = await Orthographe_de.findOne({ context });
    } else if (lang === "es") {
      orthographe = await Orthographe_es.findOne({ context });
    } else {
      return next(
        new ErrorResponse("Only en ar fr de es supported languages", 400)
      );
    }

    if (orthographe)
      return res.status(200).json({
        success: true,
        data: orthographe,
      });
    else {
      const ntfnd = await Notfound.find({
        context,
        language: lang,
        type: "orthographe",
      });
      if (Array.isArray(ntfnd) && ntfnd.length === 0) {
        const notfounditem = new Notfound({
          context,
          language: lang,
          type: "orthographe",
        });
        await notfounditem.save();
      }

      let similar = [];
      if (lang === "en") {
        similar = await Orthographe_en.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "ar") {
        similar = await Orthographe_ar.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "fr") {
        similar = await Orthographe_fr.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "de") {
        similar = await Orthographe_de.find(
          {
            context: {
              $regex: context,
              $options: "i",
            },
          },
          { context: 1, _id: 0 }
        );
      } else if (lang === "es") {
        similar = await Orthographe_es.find(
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

exports.getOrthographeNoSearch = async (req, res, next) => {
  const { pagenumber, perpage, lang } = req.params;

  try {
    const itemsperpage = perpage || 20;
    let total;
    if (lang === "en") {
      total = await Orthographe_en.find().count();
    } else if (lang === "ar") {
      total = await Orthographe_ar.find().count();
    } else if (lang === "fr") {
      total = await Orthographe_fr.find().count();
    } else if (lang === "de") {
      total = await Orthographe_de.find().count();
    } else if (lang === "es") {
      total = await Orthographe_es.find().count();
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
      data = await Orthographe_en.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "ar") {
      data = await Orthographe_ar.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "fr") {
      data = await Orthographe_fr.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "de") {
      data = await Orthographe_de.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "es") {
      data = await Orthographe_es.find()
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

exports.getOrthographeSearch = async (req, res, next) => {
  const { pagenumber, perpage, lang } = req.params;
  const { context } = req.body;

  try {
    const rgx = new RegExp(context || "", "i");
    const itemsperpage = perpage || 20;
    let total;
    if (lang === "en") {
      total = await Orthographe_en.find({ context: { $regex: rgx } }).count();
    } else if (lang === "ar") {
      total = await Orthographe_ar.find({ context: { $regex: rgx } }).count();
    } else if (lang === "fr") {
      total = await Orthographe_fr.find({ context: { $regex: rgx } }).count();
    } else if (lang === "de") {
      total = await Orthographe_de.find({ context: { $regex: rgx } }).count();
    } else if (lang === "es") {
      total = await Orthographe_es.find({ context: { $regex: rgx } }).count();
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
      data = await Orthographe_en.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "ar") {
      data = await Orthographe_ar.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "fr") {
      data = await Orthographe_fr.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "de") {
      data = await Orthographe_de.find({ context: { $regex: rgx } })
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    } else if (lang === "es") {
      data = await Orthographe_es.find({ context: { $regex: rgx } })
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
