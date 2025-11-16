import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class AuditLog extends Model {}

AuditLog.init(
  {
    id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    entity_type: { type: DataTypes.STRING, allowNull: false },
    entity_id: { type: DataTypes.UUID, allowNull: false },
    action: { type: DataTypes.STRING, allowNull: false },
    actor_user_id: { type: DataTypes.UUID, allowNull: true },
    data: { type: DataTypes.JSONB, allowNull: true }
  },
  {
    sequelize,
    modelName: "AuditLog",
    tableName: "audit_logs",
    timestamps: true,
    underscored: true
  }
);

export default AuditLog;


