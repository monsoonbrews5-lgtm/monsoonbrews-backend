/**
 * Base Controller Class for common controller operations
 */
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess, sendCreated, sendNoContent } from '../utils/response.js';

export class BaseController {
  constructor(service) {
    this.service = service;
  }

  getOne = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const record = await this.service.findById(id, req.queryOptions || {});
    return sendSuccess(res, record);
  });

  getAll = asyncHandler(async (req, res) => {
    const records = await this.service.findAll(req.queryOptions || {});
    return sendSuccess(res, records);
  });

  create = asyncHandler(async (req, res) => {
    const record = await this.service.create(req.validated || req.body);
    return sendCreated(res, record);
  });

  update = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const record = await this.service.update(id, req.validated || req.body);
    return sendSuccess(res, record, 'Updated successfully');
  });

  delete = asyncHandler(async (req, res) => {
    const { id } = req.params;
    await this.service.delete(id);
    return sendNoContent(res);
  });
}

