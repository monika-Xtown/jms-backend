const axios = require('axios');
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 }); // 10 minutes cache

class GoldRateService {
  /**
   * Fetch live gold and silver rates from GoldAPI.io or fallback to realistic static rates
   * @returns {Promise<Object>}
   */
  async getLiveRates() {
    const cachedData = cache.get('live_rates');
    if (cachedData) {
      return cachedData;
    }

    try {
      const config = {
        headers: { 'x-access-token': process.env.GOLD_API_KEY }
      };
      
      const goldRes = await axios.get('https://www.goldapi.io/api/XAU/INR', config);
      const silverRes = await axios.get('https://www.goldapi.io/api/XAG/INR', config);
      
      const goldInrPerOz = goldRes.data.price;
      const silverInrPerOz = silverRes.data.price;
      
      // Convert to grams and apply local Chennai market premium (approx 10% for Gold, 18.7% for Silver)
      const goldInrPerGram24k = (goldInrPerOz / 31.1035) * 1.1005;
      const silverInrPerGram = (silverInrPerOz / 31.1035) * 1.187;

      const prevRates = cache.get('prev_rates');

      const currentRates = {
        gold24k: Math.round(goldInrPerGram24k),
        gold22k: Math.round(goldInrPerGram24k * 0.9167),
        gold18k: Math.round(goldInrPerGram24k * 0.75),
        silver: Math.round(silverInrPerGram),
        lastUpdated: new Date().toISOString(),
        trends: {
          gold24k: this._calculateTrend(goldInrPerGram24k, prevRates?.gold24k),
          gold22k: this._calculateTrend(goldInrPerGram24k * 0.9167, prevRates?.gold22k),
          gold18k: this._calculateTrend(goldInrPerGram24k * 0.75, prevRates?.gold18k),
          silver: this._calculateTrend(silverInrPerGram, prevRates?.silver)
        }
      };

      // Update cache
      cache.set('live_rates', currentRates);
      cache.set('prev_rates', {
        gold24k: currentRates.gold24k,
        gold22k: currentRates.gold22k,
        gold18k: currentRates.gold18k,
        silver: currentRates.silver
      }, 0);

      return currentRates;
    } catch (error) {
      console.error('Error fetching live rates:', error.message);
      
      const staleData = cache.get('live_rates');
      if (staleData) {
        return {
          ...staleData,
          isStale: true
        };
      }
      
      // Return realistic fallback rates if API fails and no stale data
      return {
        gold24k: 15273,
        gold22k: 14000,
        gold18k: 11680,
        silver: 265,
        lastUpdated: new Date().toISOString(),
        trends: { gold24k: 'up', gold22k: 'up', gold18k: 'up', silver: 'up' }
      };
    }
  }

  _calculateTrend(current, previous) {
    if (!previous) return 'up';
    return current >= previous ? 'up' : 'down';
  }
}

module.exports = new GoldRateService();
