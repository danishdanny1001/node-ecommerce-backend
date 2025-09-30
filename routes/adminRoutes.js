const express = require('express');
const { getUsers, deleteUser, getSalesReport } = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');
const admin = require('../middlewares/adminMiddleware');
const router = express.Router();

router.use(protect, admin);

router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);
router.get('/sales', getSalesReport);

module.exports = router;
