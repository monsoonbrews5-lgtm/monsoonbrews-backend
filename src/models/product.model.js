import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class Product extends Model {}

Product.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    sku: { type: DataTypes.STRING, allowNull: false, unique: true },
    title: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    short_description: { type: DataTypes.TEXT, allowNull: true },
    long_description: { type: DataTypes.TEXT, allowNull: true },
    product_type: {
      type: DataTypes.ENUM("coffee", "pod", "equipment", "service"),
      allowNull: false
    },
    category_id: { type: DataTypes.UUID, allowNull: true },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
  },
  {
    sequelize,
    modelName: "Product",
    tableName: "products",
    timestamps: true,
    underscored: true
  }
);

export default Product;


