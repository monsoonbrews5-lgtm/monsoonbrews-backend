import Category from "../../models/category.model.js";
import Product from "../../models/product.model.js";
import ProductVariant from "../../models/productVariant.model.js";
import ProductImage from "../../models/productImage.model.js";
import Inventory from "../../models/inventory.model.js";
import { NotFoundError } from "../../utils/index.js";

export const listProducts = async (options = {}) => {
  return Product.findAll({
    include: [
      { model: Category, as: "category" },
      { model: ProductVariant, as: "variants", include: [{ model: ProductImage, as: "images" }, { model: Inventory, as: "inventory" }] }
    ],
    ...options
  });
};

export const createProduct = async (data) => {
  return Product.create(data);
};

export const getProductById = async (id) => {
  const product = await Product.findByPk(id, {
    include: [
      { model: Category, as: "category" },
      { model: ProductVariant, as: "variants", include: [{ model: ProductImage, as: "images" }, { model: Inventory, as: "inventory" }] }
    ]
  });
  if (!product) throw new NotFoundError("Product");
  return product;
};

export const updateProduct = async (id, patch) => {
  const product = await Product.findByPk(id);
  if (!product) throw new NotFoundError("Product");
  await product.update(patch);
  return product;
};

export const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);
  if (!product) throw new NotFoundError("Product");
  await product.destroy();
  return true;
};


