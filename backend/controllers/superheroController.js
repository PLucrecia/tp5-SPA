const Superhero = require("../models/Superhero");

// GET /api/superheroes  |  GET /api/superheroes?house=marvel|dc
exports.getAll = async (req, res) => {
  try {
    const filter = {};
    if (req.query.house) filter.house = req.query.house.toLowerCase();
    const heroes = await Superhero.find(filter).sort({ name: 1 });
    res.json({ success: true, data: heroes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/superheroes/:id
exports.getOne = async (req, res) => {
  try {
    const hero = await Superhero.findById(req.params.id);
    if (!hero) return res.status(404).json({ success: false, message: "Superhéroe no encontrado" });
    res.json({ success: true, data: hero });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/superheroes
exports.create = async (req, res) => {
  try {
    const hero = new Superhero(req.body);
    await hero.save();
    res.status(201).json({ success: true, data: hero, message: "Superhéroe creado exitosamente" });
  } catch (err) {
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: errors.join(", ") });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/superheroes/:id
exports.update = async (req, res) => {
  try {
    const hero = await Superhero.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!hero) return res.status(404).json({ success: false, message: "Superhéroe no encontrado" });
    res.json({ success: true, data: hero, message: "Superhéroe actualizado exitosamente" });
  } catch (err) {
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: errors.join(", ") });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/superheroes/:id
exports.remove = async (req, res) => {
  try {
    const hero = await Superhero.findByIdAndDelete(req.params.id);
    if (!hero) return res.status(404).json({ success: false, message: "Superhéroe no encontrado" });
    res.json({ success: true, message: `'${hero.name}' eliminado exitosamente` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
