/**
 * Dynamic Route Registration
 * Automatically registers all routes from this directory
 */
import express from 'express';
import { readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();
const routeFiles = readdirSync(__dirname).filter(
  file => file.endsWith('.routes.js') && file !== 'index.js'
);

// Dynamically register all route files
const registerRoutes = async () => {
  for (const file of routeFiles) {
    try {
      const routeModule = await import(`./${file}`);
      const route = routeModule.default;
      const routeName = file.replace('.routes.js', '');
      
      // Use route name as prefix (e.g., auth.routes.js -> /auth)
      router.use(`/${routeName}`, route);
    } catch (error) {
      console.error(`Error loading route file ${file}:`, error);
    }
  }
};

// Register routes immediately
await registerRoutes();

export default router;
