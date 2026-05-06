const express = require('express');
const router = express.Router();
const contactRoutes = require('../modules/contacts/contacts.routes');
const certificateRoutes = require('../modules/certificates/certificates.routes');
const ratesRoutes = require('../modules/rates/rates.routes');
const whatsappRoutes = require('../modules/whatsapp/whatsapp.routes');

router.use('/contacts', contactRoutes);
router.use('/certificates', certificateRoutes);
router.use('/rates', ratesRoutes);
router.use('/whatsapp', whatsappRoutes);

module.exports = router;
