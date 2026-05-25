const Trip = require('../models/travlr');

const travlr = (req, res) => {
    Trip.find()
        .then(trips => {

            console.log("COUNT:", trips.length);
            console.log(trips);

            res.render('travlr', {
                title: 'Travel',
                trips
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).send(err);
        });
};

module.exports = { travlr };