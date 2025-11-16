import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class CartItem extends Model {}

CartItem.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    cart_id: { type: DataTypes.UUID, allowNull: false },
    product_variant_id: { type: DataTypes.UUID, allowNull: false },
    qty: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    price_at_add: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
  },
  {
    sequelize,
    modelName: "CartItem",
    tableName: "cart_items",
    timestamps: true,
    underscored: true
  }
);

export default CartItem;


