import Inventory from "../../models/inventory.model.js";
import ProductVariant from "../../models/productVariant.model.js";
import { NotFoundError } from "../../utils/index.js";

export const listInventory = async () => Inventory.findAll({ include: [{ model: ProductVariant, as: "variant" }] });

export const adjustInventory = async (variantId, deltaQty) => {
  const row = await Inventory.findOne({ where: { product_variant_id: variantId } });
  if (!row) throw new NotFoundError("Inventory");
  row.quantity_available = Math.max(0, (row.quantity_available || 0) + deltaQty);
  await row.save();
  return row;
};

export const upsertInventory = async (data) => {
  const [row] = await Inventory.findOrCreate({
    where: { product_variant_id: data.product_variant_id, location: data.location },
    defaults: data
  });
  if (!row.isNewRecord) {
    await row.update(data);
  }
  return row;
};


