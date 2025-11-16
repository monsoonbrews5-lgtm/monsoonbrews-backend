import * as inventoryService from "../../services/product/inventory.service.js";
import { asyncHandler, sendSuccess, sendCreated } from "../../utils/index.js";

export const list = asyncHandler(async (req, res) => {
  const items = await inventoryService.listInventory();
  return sendSuccess(res, items);
});

export const upsert = asyncHandler(async (req, res) => {
  const row = await inventoryService.upsertInventory(req.validated);
  return sendCreated(res, row);
});

export const adjust = asyncHandler(async (req, res) => {
  const row = await inventoryService.adjustInventory(req.params.variantId, req.validated.deltaQty);
  return sendSuccess(res, row, "Adjusted");
});


