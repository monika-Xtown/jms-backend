const express = require('express');
const router = express.Router();
const contactRoutes = require('./contact.routes');
const certificateRoutes = require('./certificate.routes');

router.use('/contacts', contactRoutes);
router.use('/certificates', certificateRoutes);

module.exports = router;
