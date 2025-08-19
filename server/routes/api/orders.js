const express = require('express');
const router = express.Router();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const MOCKED_DATA = [
  {
    offerId: 123,
    offerToken: 'BTC',
    buyerToken: 'USDT',
    rateOfReturn: 0.1,
    offerYield: 0.12,
    difference: 0.2,
    officialPriceUSD: 123000.35,
    askedPriceUSD: 123000.6
  },
  {
    offerId: 321,
    offerToken: 'ETH',
    buyerToken: 'USDT',
    rateOfReturn: 0.08,
    offerYield: 0.15,
    difference: 0.1,
    officialPriceUSD: 4000.35,
    askedPriceUSD: 4001.0
  }
];

// @route    GET api/orders/:address
// @desc     Get users posts
// @access   Public
router.get('/:address', async (req, res) => {
  await sleep(1000);
  const id = req.params.address;
  res.json(MOCKED_DATA);
});

module.exports = router;
