var express = require('express');
var router = express.Router();

const ctrlMain = require('../controllers/main');
const ctrlTravlr = require('../controllers/travlr');

/* GET home page */
router.get('/', ctrlMain.homelist);

/* GET travel page (NOW uses API data via controller fetch) */
router.get('/travel', ctrlTravlr.travel);

module.exports = router;
