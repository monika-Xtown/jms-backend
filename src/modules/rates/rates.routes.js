const express = require('express');
const ratesController = require('./rates.controller');

const router = express.Router();

router.get('/live', ratesController.getLiveRates);

module.exports = router;
