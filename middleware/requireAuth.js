// Middleware that protects a route: it only lets the request through
// if it carries a valid login token. Otherwise it answers 401 (not logged in).
// Usage in a route file:  router.post('/', requireAuth, async function(req, res) { ... })
var jwt = require('jsonwebtoken');

module.exports = function requireAuth(req, res, next) {
  // The Angular app sends the header:  Authorization: Bearer <token>
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Please log in first.' });
  }

  try {
    // jwt.verify checks the token was signed with our secret and hasn't expired.
    // The user's id and name are saved on req.user for the next handler.
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Your login is invalid or has expired. Please log in again.' });
  }
};
