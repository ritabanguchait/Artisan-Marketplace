import jwt from 'jsonwebtoken';

/**
 * Generate a signed JSON Web Token (JWT) containing user ID and role
 * @param {string} id - The MongoDB User _id
 * @param {string} role - The user's role ('customer' or 'admin')
 * @returns {string} Signed JWT token
 */
const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'artisan_jwt_super_secret_key_change_in_production_2026',
    { expiresIn: '30d' }
  );
};

export default generateToken;
