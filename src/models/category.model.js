import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class Category extends Model {}

Category.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    parent_id: { type: DataTypes.UUID, allowNull: true }
  },
  {
    sequelize,
    modelName: "Category",
    tableName: "categories",
    timestamps: true,
    underscored: true
  }
);

export default Category;


