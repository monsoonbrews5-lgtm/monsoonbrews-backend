import Category from "../../models/category.model.js";
import { NotFoundError } from "../../utils/index.js";

export const listCategories = async () => Category.findAll({ include: [{ model: Category, as: "children" }] });

export const createCategory = async (data) => Category.create(data);

export const getCategoryById = async (id) => {
  const cat = await Category.findByPk(id, { include: [{ model: Category, as: "children" }] });
  if (!cat) throw new NotFoundError("Category");
  return cat;
};

export const updateCategory = async (id, patch) => {
  const cat = await Category.findByPk(id);
  if (!cat) throw new NotFoundError("Category");
  await cat.update(patch);
  return cat;
};

export const deleteCategory = async (id) => {
  const cat = await Category.findByPk(id);
  if (!cat) throw new NotFoundError("Category");
  await cat.destroy();
  return true;
};


