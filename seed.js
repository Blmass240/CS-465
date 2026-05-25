const crypto = require('crypto');
global.crypto = crypto.webcrypto;
const mongoose = require('./app_server/models/db');
const Trip = require('./app_server/models/travlr');

const trips = [
    {
        code: 'GR001',
        name: 'Gale Reef',
        length: '7 days',
        start: new Date('2026-06-01'),
        resort: 'Ocean Resort',
        perPerson: '$2000',
        image: 'reef1.jpg',
        description: 'Gale Reef - Sed et augue lorem. In sit amet placerat arcu.'
    },
    {
        code: 'DR002',
        name: 'Dawson Reef',
        length: '5 days',
        start: new Date('2026-06-15'),
        resort: 'Beachside Resort',
        perPerson: '$1800',
        image: 'reef2.jpg',
        description: 'Dawson Reef - Integer magna leo, posuere et dignissim vitae.'
    },
    {
        code: 'CR003',
        name: 'Claire’s Reef',
        length: '6 days',
        start: new Date('2026-07-01'),
        resort: 'Lagoon Resort',
        perPerson: '$2200',
        image: 'reef3.jpg',
        description: 'Claire’s Reef - Donec sed felis risus. Nulla facilisi.'
    }
];

// Clear existing documents first (optional)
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