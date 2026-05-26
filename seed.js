const mongoose = require('mongoose');
require('./app_api/models/travlr'); // IMPORTANT: load model first

const Trip = mongoose.model('trips');

const dbURI = 'mongodb://127.0.0.1:27017/travlr';

mongoose.connect(dbURI)
  .then(async () => {
    console.log('MongoDB connected');

    // Clear existing data
    await Trip.deleteMany({});

    // Insert fresh data
    await Trip.insertMany([
      {
        code: "GR001",
        name: "Gale Reef",
        length: "7 days",
        start: new Date("2026-06-01"),
        resort: "Ocean Resort",
        perPerson: "$2000",
        image: "reef1.jpg",
        description: "Gale Reef - Sed et augue lorem."
      },
      {
        code: "DR002",
        name: "Dawson Reef",
        length: "5 days",
        start: new Date("2026-06-15"),
        resort: "Beachside Resort",
        perPerson: "$1800",
        image: "reef2.jpg",
        description: "Dawson Reef - Integer magna leo."
      },
      {
        code: "CR003",
        name: "Claire’s Reef",
        length: "6 days",
        start: new Date("2026-07-01"),
        resort: "Lagoon Resort",
        perPerson: "$2200",
        image: "reef3.jpg",
        description: "Claire’s Reef - Donec sed felis risus."
      }
    ]);

    console.log('Seed data inserted successfully');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('Seed error:', err);
  });