import express from "express";
import cors from "cors";
import db from "./app/models/index.js";
import forfaitRoutes from "./app/routes/forfait.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/forfaits", forfaitRoutes);

db.sequelize.authenticate()
  .then(() => console.log("Connexion à la base de données réussie."))
  .catch((err) => console.error("Erreur de connexion :", err));

db.sequelize.sync({ force: false, alter: true }) 
  .then(() => console.log(" Base de données synchronisée."))
  .catch((err) => console.error("Erreur de synchronisation :", err));

app.listen(5000, () => {
  console.log("🚀 Serveur en cours sur le port 5000");
});
