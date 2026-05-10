var express = require('express');
var router = express.Router();

const ctrlMain = require('../controllers/main');
const ctrlTravlr = require('../controllers/travlr');

/* GET home page. */
router.get('/', ctrlMain.homelist);

/* GET Travlr page */
router.get('/travel', ctrlTravlr.travlr);

module.exports = router;
