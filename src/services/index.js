/**
 * Dynamic Service Exports
 * Automatically exports all services from this directory
 */
import { readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const services = {};
const serviceFiles = readdirSync(__dirname).filter(
  file => file.endsWith('.service.js') && file !== 'index.js' && file !== 'base.service.js'
);

// Dynamically import all service files
for (const file of serviceFiles) {
  try {
    const serviceModule = await import(`./${file}`);
    Object.assign(services, serviceModule);
  } catch (error) {
    console.error(`Error loading service ${file}:`, error);
  }
}

export default services;

// Re-export individual services for convenience
export * from './auth.service.js';
export * from './user.service.js';
export * from './admin.service.js';

