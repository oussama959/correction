const Comment = require("../models/Comment");

// Route pour créer un nouveau commentaire
const createComment = async (req, res) => {
  const { user, comment } = req.body; // Supposons que vous avez ces champs dans votre formulaire
  console.log(user, comment);
  // Créer une nouvelle instance de Comment en utilisant le modèle
  const newComment = new Comment({ user, comment });

  // Enregistrer le commentaire dans la base de données
  newComment
    .save()
    .then(() => {
      return res
        .status(200)
        .json({ success: true, message: "Comment saved successfully" });
    })
    .catch((error) => {
      return res.status(500).json({
        success: false,
        message: "An error occurred while saving the comment",
      });
    });
};

// Route pour obtenir tous les commentaires
const getAllComments = async (req, res) => {
  Comment.find()
    .sort({ _id: -1 })
    .then((comments) => {
      res.status(200).json(comments);
    })
    .catch((error) => {
      res
        .status(500)
        .json({ error: "An error occurred while retrieving comments" });
    });
};

module.exports = {
  createComment,
  getAllComments,
};
