const {
  getAllCaterers,
  getCatererById,
  createCaterer,
} = require("../models/catererModel");

function validateCatererInput(body) {
  const errors = [];

  if (!body.name || typeof body.name !== "string" || !body.name.trim()) {
    errors.push("name is required and must be a non-empty string.");
  }

  if (!body.location || typeof body.location !== "string" || !body.location.trim()) {
    errors.push("location is required and must be a non-empty string.");
  }

  if (typeof body.pricePerPlate !== "number" || Number.isNaN(body.pricePerPlate)) {
    errors.push("pricePerPlate must be a valid number.");
  }

  if (typeof body.rating !== "number" || body.rating < 1 || body.rating > 5) {
    errors.push("rating must be a number between 1 and 5.");
  }

  if (body.cuisines && !Array.isArray(body.cuisines)) {
    errors.push("cuisines must be an array of strings.");
  }

  if (Array.isArray(body.cuisines) && body.cuisines.some((item) => typeof item !== "string")) {
    errors.push("Each cuisine must be a string.");
  }

  return errors;
}

async function getCaterers(_req, res, next) {
  try {
    const caterers = await getAllCaterers();
    res.status(200).json({ success: true, data: caterers });
  } catch (error) {
    next(error);
  }
}

async function getCaterer(_req, res, next) {
  try {
    const caterer = await getCatererById(Number(_req.params.id));

    if (!caterer) {
      return res.status(404).json({ success: false, message: "Caterer not found" });
    }

    return res.status(200).json({ success: true, data: caterer });
  } catch (error) {
    return next(error);
  }
}

async function addCaterer(req, res, next) {
  try {
    const errors = validateCatererInput(req.body);

    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const created = await createCaterer(req.body);
    return res.status(201).json({ success: true, data: created });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getCaterers,
  getCaterer,
  addCaterer,
};
