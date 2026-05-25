var express = require('express');
var router = express.Router();

const ctrlMain = require('../controllers/main');
const ctrlTravel = require('../controllers/travlr'); 

router.get('/', ctrlMain.homelist);

// travel page
router.get('/travel', ctrlTravel.travel);

module.exports = router;
