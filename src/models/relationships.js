/**
 * Model Relationships Configuration
 * Centralized place for all model associations
 */
import User from './user.model.js';
import Customer from './customer.model.js';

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
};

