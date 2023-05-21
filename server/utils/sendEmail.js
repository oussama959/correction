const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, text }) => {
  try {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'your-email@gmail.com', // Remplacez par votre adresse e-mail Gmail
          pass: 'your-password' // Remplacez par votre mot de passe Gmail
        }
      });

    await transporter.sendMail({
      from: 'your-email@example.com',
      to,
      subject,
      text,
    });
  } catch (err) {
    console.error('Erreur lors de l\'envoi de l\'e-mail', err);
  }
};

module.exports = sendEmail;
