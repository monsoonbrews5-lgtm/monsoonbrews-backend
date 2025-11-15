/**
 * Dynamic Model Exports
 * Automatically exports all models from this directory
 */
import { readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { setupRelationships } from './relationships.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const models = {};
const modelFiles = readdirSync(__dirname).filter(
  file => file.endsWith('.model.js') && file !== 'index.js'
);

// Dynamically import all model files
for (const file of modelFiles) {
  const modelModule = await import(`./${file}`);
  const model = modelModule.default;
  if (model && model.name) {
    models[model.name] = model;
  }
}

// Setup relationships after all models are loaded
setupRelationships();

// Export all models
export default models;

// Named exports for convenience (with fallback to avoid errors during initialization)
export const User = models.User;
export const Customer = models.Customer;
export const Admin = models.Admin;
