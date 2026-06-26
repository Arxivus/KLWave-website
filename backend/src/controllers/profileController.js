const { parseProfilePatchBody, userRowToPublic } = require("../models/user");
const { findUserById, updateUserProfile } = require("../repositories/userRepository");

/**
 * GET `/api/profile` — профиль текущего авторизованного пользователя.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>}
 */
async function getProfile(req, res) {
  const userRow = await findUserById(req.auth.userId);

  if (!userRow) {
    res.status(404).json({ errors: ["User not found"] });
    return;
  }

  res.status(200).json({ user: userRowToPublic(userRow) });
}

/**
 * PATCH `/api/profile` — частичное обновление профиля.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>}
 */
async function patchProfile(req, res) {
  const parsed = parseProfilePatchBody(req.body);

  if (!parsed.ok) {
    res.status(400).json({ errors: parsed.errors });
    return;
  }

  try {
    const updated = await updateUserProfile(req.auth.userId, parsed.value);

    if (!updated) {
      res.status(404).json({ errors: ["User not found"] });
      return;
    }

    res.status(200).json({ user: userRowToPublic(updated) });
  } catch (err) {
    if (err instanceof Error && err.code === "23505") {
      res.status(409).json({ errors: ["telegramId already linked to another user"] });
      return;
    }

    console.error("[patchProfile]", err);
    res.status(500).json({ errors: ["Failed to update profile"] });
  }
}

module.exports = {
  getProfile,
  patchProfile,
};
