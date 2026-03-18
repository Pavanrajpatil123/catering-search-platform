const fs = require("fs/promises");
const path = require("path");

const DATA_FILE = path.join(__dirname, "..", "data", "caterers.json");

async function readCaterers() {
  const fileData = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(fileData);
}

async function writeCaterers(caterers) {
  await fs.writeFile(DATA_FILE, JSON.stringify(caterers, null, 2), "utf-8");
}

function getNextId(caterers) {
  const maxId = caterers.reduce((max, caterer) => Math.max(max, Number(caterer.id) || 0), 0);
  return maxId + 1;
}

async function getAllCaterers() {
  return readCaterers();
}

async function getCatererById(id) {
  const caterers = await readCaterers();
  return caterers.find((caterer) => caterer.id === Number(id)) || null;
}

async function createCaterer(payload) {
  const caterers = await readCaterers();

  const newCaterer = {
    id: getNextId(caterers),
    name: payload.name.trim(),
    location: payload.location.trim(),
    pricePerPlate: Number(payload.pricePerPlate),
    cuisines: Array.isArray(payload.cuisines) ? payload.cuisines : [],
    rating: Number(payload.rating),
  };

  caterers.push(newCaterer);
  await writeCaterers(caterers);

  return newCaterer;
}

module.exports = {
  getAllCaterers,
  getCatererById,
  createCaterer,
};
