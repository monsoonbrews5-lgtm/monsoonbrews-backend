import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class ProductVariant extends Model {}

ProductVariant.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    product_id: { type: DataTypes.UUID, allowNull: false },
    sku: { type: DataTypes.STRING, allowNull: false, unique: true },
    name: { type: DataTypes.STRING, allowNull: false },
    pack_size: { type: DataTypes.STRING, allowNull: true },
    price_ex_vat: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
    price_incl_vat: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
    lead_time_days: { type: DataTypes.INTEGER, allowNull: true },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
  },
  {
    sequelize,
    modelName: "ProductVariant",
    tableName: "product_variants",
    timestamps: true,
    underscored: true
  }
);

export default ProductVariant;


