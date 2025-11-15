/**
 * Dynamic Middleware Exports
 * Automatically exports all middlewares from this directory
 */
import { readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const middlewares = {};
const middlewareFiles = readdirSync(__dirname).filter(
  file => file.endsWith('.middleware.js') && file !== 'index.js'
);

// Dynamically import all middleware files
for (const file of middlewareFiles) {
  const middlewareModule = await import(`./${file}`);
  const middlewareName = file.replace('.middleware.js', '');
  
  // Export all named exports from the middleware file
  Object.assign(middlewares, middlewareModule);
  
  // Also export default exports with the middleware name
  if (middlewareModule.default) {
    middlewares[middlewareName] = middlewareModule.default;
  }
}

export default middlewares;

// Re-export individual middlewares for convenience
export * from './auth.middleware.js';
export { default as errorMiddleware } from './error.middleware.js';
export * from './validate.middleware.js';
export * from './adminAuth.middleware.js';

