import * as orderService from "../../services/order/order.service.js";
import { asyncHandler, sendSuccess, sendCreated } from "../../utils/index.js";

export const list = asyncHandler(async (req, res) => {
  const items = await orderService.listOrders();
  return sendSuccess(res, items);
});

export const create = asyncHandler(async (req, res) => {
  const created = await orderService.createOrder(req.validated);
  return sendCreated(res, created);
});

export const getById = asyncHandler(async (req, res) => {
  const item = await orderService.getOrderById(req.params.id);
  return sendSuccess(res, item);
});

export const updateStatus = asyncHandler(async (req, res) => {
  const updated = await orderService.updateOrderStatus(req.params.id, req.validated.status);
  return sendSuccess(res, updated, "Status updated");
});


