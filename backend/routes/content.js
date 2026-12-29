const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const requireAdmin = require("../middleware/requireAdmin");
const { COLLECTIONS, readContent, validateItem, addItem, updateItem, removeItem } = require("../utils/contentStore");

const router = express.Router();
const NOT_FOUND = { success: false, message: "That entry no longer exists." };

// Public: the website loads team members, partners and testimonials from here
router.get("/", asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, content: await readContent() });
}));

// Everything below changes the site and needs the admin key
router.use(requireAdmin);

router.param("collection", (req, res, next, collection) => {
  if (Object.hasOwn(COLLECTIONS, collection)) return next();
  return res.status(404).json({ success: false, message: "Unknown collection." });
});

function validate(req, res, next) {
  const { item, errors } = validateItem(req.params.collection, req.body);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, message: "Please fix the highlighted fields.", errors });
  }
  req.item = item;
  return next();
}

router.post("/:collection", validate, asyncHandler(async (req, res) => {
  const item = await addItem(req.params.collection, req.item);
  if (!item) return res.status(409).json({ success: false, message: "This list is full. Delete an entry first." });
  return res.status(201).json({ success: true, item });
}));

router.put("/:collection/:id", validate, asyncHandler(async (req, res) => {
  const item = await updateItem(req.params.collection, req.params.id, req.item);
  return item ? res.status(200).json({ success: true, item }) : res.status(404).json(NOT_FOUND);
}));

router.delete("/:collection/:id", asyncHandler(async (req, res) => {
  const removed = await removeItem(req.params.collection, req.params.id);
  return removed ? res.status(200).json({ success: true }) : res.status(404).json(NOT_FOUND);
}));

module.exports = router;
