const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const jwt = require('jsonwebtoken');

router.get('/', async (req, res) => {
  const q = req.query.q || '';
  const tag = req.query.tag || '';
  const filter = { published: true };
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (tag) filter.tags = tag;
  const events = await Event.find(filter).sort({ startDate: 1 }).limit(100);
  res.json(events);
});

router.get('/:id', async (req, res) => {
  const e = await Event.findById(req.params.id);
  if (!e) return res.status(404).json({ msg: 'Not found' });
  res.json(e);
});

const auth = (req, res, next) => {
  const header = req.header('Authorization');
  if (!header) return res.status(401).json({ msg: 'No token' });
  try {
    const token = header.replace('Bearer ', '');
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.id;
    next();
  } catch (err) { res.status(401).json({ msg: 'Token invalid' }); }
};

router.post('/', auth, async (req, res) => {
  const ev = new Event({ ...req.body, createdBy: req.userId });
  await ev.save();
  res.json(ev);
});

router.put('/:id', auth, async (req, res) => {
  const ev = await Event.findById(req.params.id);
  if (!ev) return res.status(404).json({ msg: 'Not found' });
  Object.assign(ev, req.body);
  await ev.save();
  res.json(ev);
});

router.delete('/:id', auth, async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

router.post('/:id/rsvp', auth, async (req, res) => {
  const ev = await Event.findById(req.params.id);
  if (!ev) return res.status(404).json({ msg: 'Not found' });
  if (ev.capacity && ev.attendees.length >= ev.capacity) return res.status(400).json({ msg: 'Full' });
  if (!ev.attendees.includes(req.userId)) {
    ev.attendees.push(req.userId);
    await ev.save();
  }
  res.json({ msg: 'RSVP success' });
});

module.exports = router;