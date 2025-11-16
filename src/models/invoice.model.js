import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class Invoice extends Model {}

Invoice.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    order_id: { type: DataTypes.UUID, allowNull: false },
    invoice_number: { type: DataTypes.STRING, allowNull: false, unique: true },
    total: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    status: { type: DataTypes.ENUM("draft", "issued", "paid", "overdue"), defaultValue: "draft" },
    due_date: { type: DataTypes.DATE, allowNull: true }
  },
  {
    sequelize,
    modelName: "Invoice",
    tableName: "invoices",
    timestamps: true,
    underscored: true
  }
);

export default Invoice;


