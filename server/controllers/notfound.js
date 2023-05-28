const Notfound = require("../models/Notfound");
const ErrorResponse = require("../utils/errorResponse");

exports.getNotfound = async (req, res, next) => {
  sort = { _id: -1 };

  try {
    const notfoundlist = await Notfound.find({}).sort(sort);

    return res.status(200).json({
      success: true,
      data: notfoundlist,
    });
  } catch (error) {
    return next(error);
  }
};

exports.deleteNotfound = async (req, res, next) => {
  const { id } = req.params;

  try {
    const notfounditem = await Notfound.findByIdAndDelete(id, { new: true });

    if (!notfounditem)
      return next(new ErrorResponse("item to delete not found", 400));

    return res.status(200).json({
      success: true,
      data: notfounditem,
    });
  } catch (error) {
    return next(error);
  }
};

exports.getPagination = async (req, res, next) => {
  const { pagenumber, perpage } = req.params;

  try {
    const itemsperpage = perpage || 20;
    const total = await Notfound.find().count();
    const pages = Math.ceil(total / itemsperpage);
    const page = pagenumber || 1;
    const startfrom = (page - 1) * itemsperpage;
    const data = await Notfound.find()
      .sort({ _id: -1 })
      .skip(startfrom)
      .limit(itemsperpage);

    return res.status(200).json({
      success: true,
      data: data,
      pages,
    });
  } catch (error) {
    return next(error);
  }
};
