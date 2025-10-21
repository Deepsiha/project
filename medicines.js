// backend/routes/medicines.js
const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');
const auth = require('../middleware/auth');

// POST /api/medicines -> add new (pharmacy owner only)
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'PharmacyOwner') return res.status(403).json({ message: 'Only pharmacy owners can add medicines' });

    const { name, price, quantity, description } = req.body;
    if (!name || price == null || quantity == null) return res.status(400).json({ message: 'Missing fields' });

    const med = new Medicine({ name, price, quantity, description, ownerId: req.user._id });
    await med.save();
    res.json(med);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/medicines -> all medicines (customers)
router.get('/', async (req, res) => {
  try {
    const { q } = req.query;
    const filter = q ? { name: new RegExp(q, 'i') } : {};
    const meds = await Medicine.find(filter).populate('ownerId','name email');
    res.json(meds);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/medicines/my -> pharmacy's medicines (owner)
router.get('/my', auth, async (req, res) => {
  try {
    if (req.user.role !== 'PharmacyOwner') return res.status(403).json({ message: 'Only pharmacy owners' });
    const meds = await Medicine.find({ ownerId: req.user._id });
    res.json(meds);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/medicines/:id -> edit (owner only)
router.put('/:id', auth, async (req, res) => {
  try {
    const med = await Medicine.findById(req.params.id);
    if (!med) return res.status(404).json({ message: 'Medicine not found' });
    if (med.ownerId.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not owner' });

    const { name, price, quantity, description } = req.body;
    med.name = name ?? med.name;
    med.price = price ?? med.price;
    med.quantity = quantity ?? med.quantity;
    med.description = description ?? med.description;
    await med.save();
    res.json(med);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/medicines/:id -> owner only
router.delete('/:id', auth, async (req, res) => {
  try {
    const med = await Medicine.findById(req.params.id);
    if (!med) return res.status(404).json({ message: 'Medicine not found' });
    if (med.ownerId.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not owner' });

    await med.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
