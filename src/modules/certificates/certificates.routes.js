const express = require('express');
const router = express.Router();
const certificatesController = require('./certificates.controller');

router.get('/token/:id', certificatesController.getToken);
router.get('/image/:id', certificatesController.getImage);

module.exports = router;
