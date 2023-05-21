const DetectLanguage = require("detectlanguage");
const ErrorResponse = require("../utils/errorResponse");
const LanguageToolApi = require("language-grammar-api");

const options = {
  endpoint: "https://languagetool.org/api/v2",
};

const languageToolClient = new LanguageToolApi(options);

exports.getLanguage = async (req, res, next) => {
  const { context } = req.body;
  try {
    if (!context) return next(new ErrorResponse("Please provide context", 400));

    const detectlanguage = new DetectLanguage(process.env.LANG_DET_KEY);
    const result = await detectlanguage.detect(context);

    if (!result)
      return next(new ErrorResponse("Error detecting the language", 500));

    let languageCode;
    let languageReliability;
    if (Array.isArray(result) && result.length !== 0) {
      languageCode = result[0]?.language;
      languageReliability = result[0]?.isReliable;
    }

    return res.status(200).json({
      success: true,
      language: languageCode,
      isReliable: languageReliability,
      data: result,
    });
  } catch (error) {
    return next(error);
  }
};

exports.getGrammar = async (req, res, next) => {
  const { context } = req.body;
  try {
    const check = await languageToolClient.check({
      text: context,
      language: "auto",
    });

    const correction = check?.matches;

    return res.status(200).json({
      success: true,
      correction,
    });
  } catch (error) {
    return next(error);
  }
};
