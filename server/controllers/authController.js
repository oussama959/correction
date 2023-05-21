const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const User = require("../model/User");

require("dotenv").config();

const transporter = nodemailer.createTransport({
  // Configuration de  service d'envoi d'e-mails
  // Par exemple, vous pouvez utiliser Gmail ou Mailgun.
});

const register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "L'utilisateur existe déjà" });
    }

    // Hachage du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer un nouvel utilisateur
    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
    });

    // Sauvegarder l'utilisateur dans la base de données
    await newUser.save();

    res.status(200).json({ message: "Inscription réussie" });
  } catch (err) {
    console.error("Erreur lors de l'inscription", err);
    res.status(500).json({ message: "Erreur lors de l'inscription" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifier si l'utilisateur existe
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "L'utilisateur n'existe pas" });
    }

    // Vérifier le mot de passe
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Mot de passe incorrect" });
    }

    // Générer un jeton d'authentification
    const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY);

    res.status(200).json({ token });
  } catch (err) {
    console.error("Erreur lors de la connexion", err);
    res.status(500).json({ message: "Erreur lors de la connexion" });
  }
};

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // Vérifier si l'utilisateur existe
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "L'utilisateur n'existe pas" });
    }

    // Logique pour l'envoi du lien de réinitialisation du mot de passe
    const resetToken = jwt.sign(
      { userId: user._id },
      process.env.RESET_SECRET_KEY,
      { expiresIn: "1h" }
    );

    const resetLink = `http://example.com/reset-password/${resetToken}`;

    // Envoi de l'e-mail de réinitialisation du mot de passe
    const mailOptions = {
      from: "your_email@example.com",
      to: user.email,
      subject: "Réinitialisation du mot de passe",
      html: `Veuillez cliquer sur le lien suivant pour réinitialiser votre mot de passe : <a href="${resetLink}">${resetLink}</a>`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Erreur lors de l'envoi de l'e-mail", error);
        return res
          .status(500)
          .json({ message: "Erreur lors de l'envoi de l'e-mail" });
      }

      res
        .status(200)
        .json({ message: "E-mail de réinitialisation du mot de passe envoyé" });
    });
  } catch (err) {
    console.error("Erreur lors de la réinitialisation du mot de passe", err);
    res
      .status(500)
      .json({ message: "Erreur lors de la réinitialisation du mot de passe" });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;

    // Vérifier le jeton de réinitialisation
    const decodedToken = jwt.verify(resetToken, process.env.RESET_SECRET_KEY);

    // Vérifier si l'utilisateur existe
    const user = await User.findById(decodedToken.userId);
    if (!user) {
      return res.status(404).json({ message: "L'utilisateur n'existe pas" });
    }

    // Hachage du nouveau mot de passe
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Mettre à jour le mot de passe de l'utilisateur
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ message: "Mot de passe réinitialisé avec succès" });
  } catch (err) {
    console.error("Erreur lors de la réinitialisation du mot de passe", err);
    res
      .status(500)
      .json({ message: "Erreur lors de la réinitialisation du mot de passe" });
  }
};

const isAdmin = async (req, res, next) => {
  try {
    if ("/* utilisateur est un administrateur */") {
      next();
    } else {
      res.status(401).json({ message: "Accès non autorisé" });
    }
  } catch (err) {
    console.error("Erreur lors de la vérification de l'administrateur", err);
    res
      .status(500)
      .json({ message: "Erreur lors de la vérification de l'administrateur" });
  }
};

module.exports = {
  register,
  login,
  forgotPassword,
  resetPassword,
  isAdmin,
};
