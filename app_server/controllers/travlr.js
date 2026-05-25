const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    }
};

const travel = async (req, res) => {
    try {
        const response = await fetch(tripsEndpoint, options);
        const json = await response.json();

        console.log("API DATA:", json);

        res.render('travlr', {   // IMPORTANT: matches your file name travlr.hbs
            title: 'Travel',
            trips: json
        });

    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
};

module.exports = { travel };
