/**
 * Base Service Class for common database operations
 */
import { NotFoundError } from '../utils/errors.js';

export class BaseService {
  constructor(model) {
    this.model = model;
  }

  async findById(id, options = {}) {
    const record = await this.model.findByPk(id, options);
    if (!record) {
      throw new NotFoundError(this.model.name);
    }
    return record;
  }

  async findAll(options = {}) {
    return this.model.findAll(options);
  }

  async findOne(options = {}) {
    return this.model.findOne(options);
  }

  async create(data, options = {}) {
    return this.model.create(data, options);
  }

  async update(id, data, options = {}) {
    const record = await this.findById(id);
    await record.update(data, options);
    return record;
  }

  async delete(id, options = {}) {
    const record = await this.findById(id);
    await record.destroy(options);
    return record;
  }

  async count(options = {}) {
    return this.model.count(options);
  }
}

