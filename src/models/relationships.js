/**
 * Model Relationships Configuration
 * Centralized place for all model associations
 */
import User from './user.model.js';
import Customer from './customer.model.js';
import Category from './category.model.js';
import Product from './product.model.js';
import ProductVariant from './productVariant.model.js';
import ProductImage from './productImage.model.js';
import Inventory from './inventory.model.js';
import PriceTier from './priceTier.model.js';
import Cart from './cart.model.js';
import CartItem from './cartItem.model.js';
import Order from './order.model.js';
import OrderItem from './orderItem.model.js';
import Payment from './payment.model.js';
import Invoice from './invoice.model.js';
import Shipment from './shipment.model.js';
import ShippingAddress from './shippingAddress.model.js';
import Sample from './sample.model.js';

export const setupRelationships = () => {
  // User - Customer relationship
  User.belongsTo(Customer, {
    foreignKey: 'customer_id',
    as: 'customer'
  });

  Customer.hasMany(User, {
    foreignKey: 'customer_id',
    as: 'users'
  });

  // Category self-relation
  Category.hasMany(Category, { foreignKey: 'parent_id', as: 'children' });
  Category.belongsTo(Category, { foreignKey: 'parent_id', as: 'parent' });

  // Product - Category
  Product.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });
  Category.hasMany(Product, { foreignKey: 'category_id', as: 'products' });

  // Product - ProductVariant
  ProductVariant.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
  Product.hasMany(ProductVariant, { foreignKey: 'product_id', as: 'variants' });

  // ProductVariant - ProductImage
  ProductImage.belongsTo(ProductVariant, { foreignKey: 'product_variant_id', as: 'variant' });
  ProductVariant.hasMany(ProductImage, { foreignKey: 'product_variant_id', as: 'images' });

  // ProductVariant - Inventory
  Inventory.belongsTo(ProductVariant, { foreignKey: 'product_variant_id', as: 'variant' });
  ProductVariant.hasMany(Inventory, { foreignKey: 'product_variant_id', as: 'inventory' });

  // ProductVariant - PriceTier (and Customer)
  PriceTier.belongsTo(ProductVariant, { foreignKey: 'product_variant_id', as: 'variant' });
  ProductVariant.hasMany(PriceTier, { foreignKey: 'product_variant_id', as: 'price_tiers' });
  PriceTier.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer' });
  Customer.hasMany(PriceTier, { foreignKey: 'customer_id', as: 'price_tiers' });

  // Cart - User/Customer
  Cart.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  User.hasMany(Cart, { foreignKey: 'user_id', as: 'carts' });
  Cart.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer' });
  Customer.hasMany(Cart, { foreignKey: 'customer_id', as: 'carts' });

  // CartItem - Cart / ProductVariant
  CartItem.belongsTo(Cart, { foreignKey: 'cart_id', as: 'cart' });
  Cart.hasMany(CartItem, { foreignKey: 'cart_id', as: 'items' });
  CartItem.belongsTo(ProductVariant, { foreignKey: 'product_variant_id', as: 'variant' });
  ProductVariant.hasMany(CartItem, { foreignKey: 'product_variant_id', as: 'cart_items' });

  // Order - Customer/User/ShippingAddress
  Order.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer' });
  Customer.hasMany(Order, { foreignKey: 'customer_id', as: 'orders' });
  Order.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  User.hasMany(Order, { foreignKey: 'user_id', as: 'orders' });
  Order.belongsTo(ShippingAddress, { foreignKey: 'shipping_address_id', as: 'shipping_address' });
  ShippingAddress.hasMany(Order, { foreignKey: 'shipping_address_id', as: 'orders' });

  // OrderItem - Order / ProductVariant
  OrderItem.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });
  Order.hasMany(OrderItem, { foreignKey: 'order_id', as: 'items' });
  OrderItem.belongsTo(ProductVariant, { foreignKey: 'product_variant_id', as: 'variant' });
  ProductVariant.hasMany(OrderItem, { foreignKey: 'product_variant_id', as: 'order_items' });

  // Payment / Invoice / Shipment - Order
  Payment.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });
  Order.hasMany(Payment, { foreignKey: 'order_id', as: 'payments' });
  Invoice.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });
  Order.hasMany(Invoice, { foreignKey: 'order_id', as: 'invoices' });
  Shipment.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });
  Order.hasMany(Shipment, { foreignKey: 'order_id', as: 'shipments' });

  // ShippingAddress - Customer
  ShippingAddress.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer' });
  Customer.hasMany(ShippingAddress, { foreignKey: 'customer_id', as: 'shipping_addresses' });

  // Sample - Customer / ProductVariant
  Sample.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer' });
  Customer.hasMany(Sample, { foreignKey: 'customer_id', as: 'samples' });
  Sample.belongsTo(ProductVariant, { foreignKey: 'product_variant_id', as: 'variant' });
  ProductVariant.hasMany(Sample, { foreignKey: 'product_variant_id', as: 'samples' });
};

