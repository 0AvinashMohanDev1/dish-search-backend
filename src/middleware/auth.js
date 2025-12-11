export class Middleware {
  // Express middleware function
  authMiddleware(req, res, next) {
    // For this assignment we keep it simple:
    // pass-through. Add token checks here when needed.
    next();
  }
}
