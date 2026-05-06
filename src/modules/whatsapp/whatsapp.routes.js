const express = require('express');
const router = express.Router();
const whatsappController = require('./whatsapp.controller');

router.post('/webhook', whatsappController.webhook);

module.exports = router;
