const mongoose = require('./db'); // Database connection
const Trip = require('./travlr'); // Trip schema
const fs = require('fs');

// Read the trips JSON file
const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

// Remove existing records and insert new ones
Trip.deleteMany({})
    .then(() => Trip.insertMany(trips))
    .then(() => {
        console.log('Seed data inserted successfully!');
        mongoose.connection.close();
    })
    .catch(err => {
        console.error(err);
        mongoose.connection.close();
    });