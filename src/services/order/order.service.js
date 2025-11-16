import Order from "../../models/order.model.js";
import OrderItem from "../../models/orderItem.model.js";
import ProductVariant from "../../models/productVariant.model.js";
import { NotFoundError } from "../../utils/index.js";
import sequelize from "../../config/sequelize.js";

export const listOrders = async () => {
  return Order.findAll({ include: [{ model: OrderItem, as: "items" }] });
};

export const getOrderById = async (id) => {
  const order = await Order.findByPk(id, { include: [{ model: OrderItem, as: "items" }] });
  if (!order) throw new NotFoundError("Order");
  return order;
};

export const createOrder = async (data) => {
  return sequelize.transaction(async (t) => {
    const order = await Order.create(
      {
        order_number: data.order_number,
        customer_id: data.customer_id,
        user_id: data.user_id,
        status: "placed",
        total_ex_vat: 0,
        total_incl_vat: 0,
        shipping_address_id: data.shipping_address_id || null,
        placed_at: new Date()
      },
      { transaction: t }
    );

    let totalEx = 0;
    let totalIncl = 0;
    for (const item of data.items || []) {
      const variant = await ProductVariant.findByPk(item.product_variant_id, { transaction: t });
      if (!variant) throw new NotFoundError("ProductVariant");
      const lineTotal = Number(variant.price_incl_vat) * item.qty;
      totalIncl += lineTotal;
      totalEx += Number(variant.price_ex_vat) * item.qty;
      await OrderItem.create(
        {
          order_id: order.id,
          product_variant_id: item.product_variant_id,
          qty: item.qty,
          unit_price: variant.price_incl_vat,
          line_total: lineTotal
        },
        { transaction: t }
      );
    }

    order.total_ex_vat = totalEx;
    order.total_incl_vat = totalIncl;
    await order.save({ transaction: t });
    return order;
  });
};

export const updateOrderStatus = async (id, status) => {
  const order = await Order.findByPk(id);
  if (!order) throw new NotFoundError("Order");
  order.status = status;
  await order.save();
  return order;
};


