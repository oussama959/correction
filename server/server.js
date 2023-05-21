const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const errorHandler = require("./middleware/error");
const dotenv = require("dotenv");
const grammaireRoutes = require("./routes/grammaireRoutes");
const conjugaisonRoutes = require("./routes/conjugaisonRoutes");
const orthographeRoutes = require("./routes/orthographeRoutes");
const vocabulaireRoutes = require("./routes/vocabulaireRoutes");
const commentRoutes = require("./routes/commentRoutes");
const detectionRoutes = require("./routes/detectionRoutes");
const notfoundRoutes = require("./routes/notfoundRoutes");

//configuration and initialisation
dotenv.config({ path: "./config/.env" });
const app = express();

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Test
app.get("/", (req, res) => {
  return res.status(200).json({ message: "success 🥳 🥳 !" });
});

//routes
app.use("/api/conjugaison", conjugaisonRoutes);
app.use("/api/grammaire", grammaireRoutes);
app.use("/api/orthographe", orthographeRoutes);
app.use("/api/vocabulaire", vocabulaireRoutes);
// app.use("/api/detect", detectionRoutes);
// app.use("/api/notfound", notfoundRoutes);
app.use("/api/comment", commentRoutes);
// app.use(errorHandler);

// router.post("/register", authController.register);
// router.post("/login", authController.login);
// router.post("/forgot-password", authController.forgotPassword);
// router.post("/reset-password", authController.resetPassword);

// router.get("/admin", authController.isAdmin, (req, res) => {
//   res.status(200).json({ message: "Page d'administration" });
// });

//server start
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(console.log("Database Connected 🚀"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 8000;

app.listen(
  PORT,
  console.log(`Server Running In ${process.env.NODE_ENV} Mode On Port ${PORT}`)
);
