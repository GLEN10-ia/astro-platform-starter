// Placeholder for authentication middleware

// This middleware would check for a valid JWT and attach the user to the request.
const isAuthenticated = (req, res, next) => {
  // In the future, this will validate the token.
  // For now, we simulate an authenticated user, and we'll even give them a role.
  req.user = {
    id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef', // A mock user ID
    role: 'admin', // We'll default to 'admin' for now to test protected routes.
                   // Change to 'supervisor' to test role restrictions.
  };
  console.log('Middleware: User is authenticated (simulated).');
  next();
};

// This middleware would check if the authenticated user has the 'admin' role.
const isAdmin = (req, res, next) => {
  // First, ensure the user is "authenticated" by our placeholder
  if (!req.user) {
    return res.status(401).json({ message: 'Authentication required.' });
  }

  // Now, check the role
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden: Administrator access required.' });
  }

  console.log('Middleware: User has admin privileges (simulated).');
  next();
};

module.exports = {
  isAuthenticated,
  isAdmin,
};
