import db from "../models/index.js";
const Forfait = db.Forfait;

// Créer un forfait
export const create = async (req, res) => {
  try {
    const nouveauForfait = await Forfait.create(req.body);
    res.status(201).json(nouveauForfait);
  } catch (error) {
    console.error("Erreur ajout forfait:", error);
    res.status(500).json({ message: "Erreur ajout forfait", error });
  }
};

// Obtenir tous les forfaits
export const findAll = async (req, res) => {
  try {
    const data = await Forfait.findAll();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors du chargement des forfaits", error });
  }
};

//  Obtenir un forfait par ID
export const findOne = async (req, res) => {
  try {
    const data = await Forfait.findByPk(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Forfait non trouvé" });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération du forfait", error });
  }
};

//  Mettre à jour un forfait
export const update = async (req, res) => {
  try {
    const id = req.params.id;
    const [updated] = await Forfait.update(req.body, { where: { id } });

    if (updated) {
      const forfait = await Forfait.findByPk(id);
      res.status(200).json(forfait);
    } else {
      res.status(404).json({ message: "Forfait non trouvé" });
    }
  } catch (error) {
    console.error("Erreur lors de la modification:", error);
    res.status(500).json({ message: "Erreur lors de la modification du forfait", error });
  }
};

// Supprimer un forfait
export const remove = async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Forfait.destroy({ where: { id } });
    if (deleted) {
      res.json({ message: "Forfait supprimé avec succès" });
    } else {
      res.status(404).json({ message: "Forfait non trouvé" });
    }
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression du forfait", error });
  }
};

// Ajouter des forfaits de test si table vide
/////////////seedForfaits();
