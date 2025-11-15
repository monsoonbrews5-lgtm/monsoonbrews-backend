import { getMe as getUserMe, updateMe as updateUserMe } from "../services/index.js";
import { asyncHandler } from "../utils/index.js";
import { sendSuccess } from "../utils/index.js";

export const getMe = asyncHandler(async (req, res) => {
  const me = await getUserMe(req.user.id);
  return sendSuccess(res, me);
});

export const updateMe = asyncHandler(async (req, res) => {
  const updated = await updateUserMe(req.user.id, req.validated);
  return sendSuccess(res, updated, "Updated successfully");
});
