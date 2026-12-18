const express = require('express');
const { register, login, getMe } = require('../controllers/auth.controller');
const validate = require('../middleware/validate');
const { registerSchema, loginSchema } = require('../validators/auth.validator');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/requireRole');

const router = express.Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.get('/me', protect, getMe);

// Protected test route to verify auth + role middleware
router.get('/provider-only', protect, requireRole('provider'), (req, res) => {
  res.status(200).json({
    success: true,
    message: `Welcome provider ${req.user.name}`,
  });
});

module.exports = router;