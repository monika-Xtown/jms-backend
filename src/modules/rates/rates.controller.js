const goldRateService = require('../../services/goldRate.service');

const getLiveRates = async (req, res) => {
  try {
    const rates = await goldRateService.getLiveRates();
    res.status(200).json({
      status: 'success',
      data: rates
    });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      message: error.message
    });
  }
};

module.exports = {
  getLiveRates
};
