const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).exec();

        if (!Array.isArray(trips)) {
            return res
                .status(404)
                .json({ message: "Unexpected API response" });
        }

        if (trips.length === 0) {
            return res
                .status(404)
                .json({ message: "No trips found" });
        }

        res.status(200).json(trips);

    } catch (err) {
        res.status(500).json(err);
    }
};

const tripsFindCode = async (req, res) => {
    try {
        const trip = await Trip
            .find({ code: req.params.tripCode })
            .exec();

        if (!trip) {
            return res
                .status(404)
                .json({ message: "Trip not found" });
        }

        res.status(200).json(trip);

    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    tripsList,
    tripsFindCode
};