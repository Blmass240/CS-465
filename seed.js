const crypto = require('crypto');
global.crypto = crypto.webcrypto;

const mongoose = require('mongoose');
const Trip = require('./app_server/models/travlr');

// connect to DB FIRST
mongoose.connect('mongodb://127.0.0.1/travlr');

const trips = [
    {
        code: 'GR001',
        name: 'Gale Reef',
        length: '7 days',
        start: new Date('2026-06-01'),
        resort: 'Ocean Resort',
        perPerson: '$2000',
        image: 'reef1.jpg',
        description: 'Gale Reef - Sed et augue lorem.'
    },
    {
        code: 'DR002',
        name: 'Dawson Reef',
        length: '5 days',
        start: new Date('2026-06-15'),
        resort: 'Beachside Resort',
        perPerson: '$1800',
        image: 'reef2.jpg',
        description: 'Dawson Reef - Integer magna leo.'
    },
    {
        code: 'CR003',
        name: 'Claire’s Reef',
        length: '6 days',
        start: new Date('2026-07-01'),
        resort: 'Lagoon Resort',
        perPerson: '$2200',
        image: 'reef3.jpg',
        description: 'Claire’s Reef - Donec sed felis risus.'
    }
];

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