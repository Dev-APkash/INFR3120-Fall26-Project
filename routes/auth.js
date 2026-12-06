// Register and login routes, mounted at /api/auth in app.js.
var express = require('express');
var router = express.Router();
var bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');
const User = require('../models/user');

/* POST /api/auth/register: create a new account.
   The password is hashed with bcrypt before saving, so Atlas only
   ever holds the hash, never the real password. */
router.post('/register', async function(req, res, next) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }

    // Stop two accounts having the same username
    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(400).json({ message: 'That username is already taken.' });
    }

    // 10 = how many rounds of hashing (higher is slower and harder to crack)
    const hash = await bcrypt.hash(password, 10);
    await User.create({ username, password: hash });
    res.status(201).json({ message: 'Account created. You can now log in.' });
  } catch (err) {
    next(err);
  }
});

/* POST /api/auth/login: check the username and password.
   If they match, send back a token (JWT). The Angular app saves it and
   sends it with every create/edit/delete request to prove who is logged in. */
router.post('/login', async function(req, res, next) {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    // bcrypt.compare hashes the typed password and checks it against the saved hash.
    // Same message for both cases, so nobody can guess which usernames exist.
    if (!user || !(await bcrypt.compare(password || '', user.password))) {
      return res.status(401).json({ message: 'Wrong username or password.' });
    }

    // The token holds the user's id and name, is signed with our secret,
    // and stops working after 1 day.
    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );
    res.json({ token, username: user.username });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
