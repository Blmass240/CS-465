var fs = require('fs');

var trips = JSON.parse(
    fs.readFileSync('./data/trips.json', 'utf8')
);

const travlr = (req, res) => {
    res.render('travlr', {
        title: 'Travel',
        trips
    });
};

module.exports = {
    travlr
};