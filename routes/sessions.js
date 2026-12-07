// Study session routes, mounted at /api/sessions in app.js.
// Anyone can view sessions. Creating, editing and deleting need a login token
// (requireAuth checks it and answers 401 if it's missing or invalid).
var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');
const StudySession = require('../models/studySession');
const requireAuth = require('../middleware/requireAuth');

// Takes only the five fields we expect from the request body,
// so nobody can sneak in other fields (like _id or createdAt).
function getSessionFields(body) {
  const { course, topic, date, location, host } = body;
  return { course, topic, date, location, host };
}

/* GET /api/sessions: all study sessions, soonest first. */
router.get('/', async function (req, res, next) {
  try {
    const sessions = await StudySession.find().sort({ date: 1 });
    res.json(sessions);
  } catch (err) {
    next(err);
  }
});

/* GET /api/sessions/:id: one study session (used to fill the Edit form).
   A badly formed id can't match any session, so it gets a 404 too. */
router.get('/:id', async function (req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Study session not found.' });
    }
    const session = await StudySession.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: 'Study session not found.' });
    }
    res.json(session);
  } catch (err) {
    next(err);
  }
});

/* POST /api/sessions: create a study session (login required).
   If a required field is missing, Mongoose throws a ValidationError,
   which the error handler in app.js turns into a 400. */
router.post('/', requireAuth, async function (req, res, next) {
  try {
    const session = await StudySession.create(getSessionFields(req.body));
    res.status(201).json(session);
  } catch (err) {
    next(err);
  }
});

/* PUT /api/sessions/:id: update a study session (login required).
   runValidators applies the same "required" rules as creating,
   and returnDocument: 'after' sends back the updated session instead of the old one. */
router.put('/:id', requireAuth, async function (req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Study session not found.' });
    }
    const session = await StudySession.findByIdAndUpdate(
      req.params.id,
      getSessionFields(req.body),
      { runValidators: true, returnDocument: 'after' }
    );
    if (!session) {
      return res.status(404).json({ message: 'Study session not found.' });
    }
    res.json(session);
  } catch (err) {
    next(err);
  }
});

/* DELETE /api/sessions/:id: delete a study session (login required). */
router.delete('/:id', requireAuth, async function (req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Study session not found.' });
    }
    const session = await StudySession.findByIdAndDelete(req.params.id);
    if (!session) {
      return res.status(404).json({ message: 'Study session not found.' });
    }
    res.json({ message: 'Study session deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
