// Express 4 doesn't catch errors from async routes; this passes them to the error handler.
module.exports = (handler) => (req, res, next) => handler(req, res, next).catch(next);
