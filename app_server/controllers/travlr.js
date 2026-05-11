const Trip = require('../models/travlr');

const travlr = (req, res) => {
    Trip.find()
        .then(trips => {
            res.render('travlr', {
                title: 'Travel',
                trips
            });
        })
        .catch(err => {
            res.status(500).send(err);
        });
};

module.exports = { travlr };