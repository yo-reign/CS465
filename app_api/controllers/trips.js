const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');

// GET: /trips - lists all the trips
const tripList = async (req, res) => {
    try {
        const trips = await Model.find({}).exec();
        return res.status(200).json(trips || []);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// GET: /trips/:tripCode - find by code
const tripsFindByCode = async (req, res) => {
    try {
        const docs = await Model.find({ code: req.params.tripCode }).exec();
        if (!docs || docs.length === 0) {
            return res.status(404).json({ message: 'Trip not found' });
        }
        return res.status(200).json(docs);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// POST: /trips - add a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const newTrip = new Trip({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description,
        });

        const saved = await newTrip.save();
        return res.status(201).json(saved);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

// PUT: /trips/:tripCode - update an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const updated = await Model.findOneAndUpdate(
            { code: req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description,
            },
            { new: true, runValidators: true }
        ).exec();

        if (!updated) {
            return res.status(404).json({ message: 'Trip not found' });
        }
        return res.status(200).json(updated);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

module.exports = {
    tripList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
};
