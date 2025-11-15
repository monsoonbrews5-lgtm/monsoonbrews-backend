/**
 * Dynamic Validator Exports
 * Automatically exports all validators from this directory
 */
import { readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const validators = {};
const validatorFiles = readdirSync(__dirname).filter(
  file => file.endsWith('.validator.js') && file !== 'index.js'
);

// Dynamically import all validator files
for (const file of validatorFiles) {
  try {
    const validatorModule = await import(`./${file}`);
    Object.assign(validators, validatorModule);
  } catch (error) {
    console.error(`Error loading validator ${file}:`, error);
  }
}

export default validators;

// Re-export individual validators for convenience
export * from './auth.validator.js';
export * from './user.validator.js';
export * from './admin.validator.js';

