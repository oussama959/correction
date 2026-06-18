const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const errorHandler = require("./middleware/error");
const dotenv = require("dotenv");
const grammaireRoutes = require("./routes/grammaireRoutes");
const conjugaisonRoutes = require("./routes/conjugaisonRoutes");
const orthographeRoutes = require("./routes/orthographeRoutes");
const vocabulaireRoutes = require("./routes/vocabulaireRoutes");
const supportRoutes = require("./routes/supportRoutes");
const notfoundRoutes = require("./routes/notfoundRoutes");
const userRoutes = require("./routes/usersRoutes");

//configuration and initialisation
dotenv.config({ path: "./config/.env" });
const app = express();
const corsOptions = {
  origin: true, //included origin as true
  credentials: true, //included credentials as true
};

app.use(cors(corsOptions));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Test
app.get("/", (req, res) => {
  return res.status(200).json({ message: "success 🥳 🥳 !" });
});

//routes
app.use("/api/users", userRoutes);
app.use("/api/conjugaison", conjugaisonRoutes);
app.use("/api/grammaire", grammaireRoutes);
app.use("/api/orthographe", orthographeRoutes);
app.use("/api/vocabulaire", vocabulaireRoutes);
app.use("/api/notfound", notfoundRoutes);
app.use("/api/support", supportRoutes);
app.use(errorHandler);

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(console.log("Database Connected 🚀"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 4000;

app.listen(
  PORT,
  console.log(`Server Running In ${process.env.NODE_ENV} Mode On Port ${PORT}`)
);
