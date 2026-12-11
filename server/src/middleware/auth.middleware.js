const { Clerk } = require('@clerk/clerk-sdk-node');

if (!process.env.CLERK_SECRET_KEY) {
  console.error('CLERK_SECRET_KEY is not set!');
}

const clerk = new Clerk({ secretKey: process.env.CLERK_SECRET_KEY });

const customAuthMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Please log in first.' });
  }

  try {
    const claims = await clerk.verifyToken(token, { clockSkewInMs: 60000 });
    if (!claims) {
      return res.status(401).json({ message: 'Invalid token.' });
    }
    req.auth = { userId: claims.sub };
    next();
  } catch (error) {
    console.error('Authentication error:', error.message);
    return res.status(401).json({ message: 'Authentication failed.' });
  }
};

module.exports = { customAuthMiddleware };
