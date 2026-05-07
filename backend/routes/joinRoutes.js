const express = require('express');
const router = express.Router();
const { submitRequest, getRequests, updateStatus } = require('../controllers/joinController');

router.post('/submit', submitRequest);
router.get('/all', getRequests);
router.put('/:id/status', updateStatus);

module.exports = router;
