import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class Sample extends Model {}

Sample.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    customer_id: { type: DataTypes.UUID, allowNull: false },
    product_variant_id: { type: DataTypes.UUID, allowNull: false },
    status: { type: DataTypes.ENUM("requested", "sent", "received"), defaultValue: "requested" }
  },
  {
    sequelize,
    modelName: "Sample",
    tableName: "samples",
    timestamps: true,
    underscored: true
  }
);

export default Sample;


