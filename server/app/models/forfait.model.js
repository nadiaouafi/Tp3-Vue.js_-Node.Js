export default (sequelize, DataTypes) => {
  const Forfait = sequelize.define(
    "forfait",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nom: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
      },
      prix: {
        type: DataTypes.FLOAT,
      },
      categorie: {
        type: DataTypes.STRING,
      },
      image: {
        type: DataTypes.STRING,
      },
    },
    { timestamps: false }
    
  );
  return Forfait;
};
