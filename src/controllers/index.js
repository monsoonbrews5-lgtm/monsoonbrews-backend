/**
 * Dynamic Controller Exports
 * Automatically exports all controllers from this directory
 */
import { readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const controllers = {};
const controllerFiles = readdirSync(__dirname).filter(
  file => file.endsWith('.controller.js') && file !== 'index.js' && file !== 'base.controller.js'
);

// Dynamically import all controller files
for (const file of controllerFiles) {
  try {
    const controllerModule = await import(`./${file}`);
    Object.assign(controllers, controllerModule);
  } catch (error) {
    console.error(`Error loading controller ${file}:`, error);
  }
}

export default controllers;

// Re-export individual controllers for convenience
export * from './auth.controller.js';
export * from './user.controller.js';
export * from './admin.controller.js';

