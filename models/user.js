// Mongoose model for one user account.
// We never store the real password, only a bcrypt hash of it
// (see routes/auth.js), so even we can't read users' passwords in Atlas.
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true }, // login name, no duplicates
  password: { type: String, required: true }                            // bcrypt hash
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
