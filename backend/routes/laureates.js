const express = require('express');
const router = express.Router();
const { getDB } = require('../db');
const { COLLECTION } = require('../config');
const { ObjectId } = require('mongodb');

router.get('/', async (req, res) => {
    try {
        const { category, yearFrom, yearTo, country, countryCode, search } = req.query;
        console.log(yearFrom, yearTo)
        const filter = {};
        if (category) filter['prizes.category'] = category;
        if (yearFrom || yearTo) {
            filter['prizes.year'] = {};

            if (yearFrom) {
                filter['prizes.year'].$gte = String(yearFrom);
            }

            if (yearTo) {
                filter['prizes.year'].$lte = String(yearTo);
            }
}
        if (countryCode) filter['bornCountryCode'] = countryCode.toUpperCase();
        else if (country) filter['bornCountry'] = country;
        if (search) filter['$or'] = [
            { firstname: search },
            { surname: search }
        ];
        console.log('Filter:', filter);
        const db = getDB();
        const laureates = await db
            .collection(COLLECTION)
            .find(filter)
            .collation({ locale: 'en', strength: 2 })
            .toArray();

        res.json(laureates);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (!ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid id' });
        const db = getDB();
        const laureate = await db.collection(COLLECTION).findOne({ _id: new ObjectId(id) });
        if (!laureate) return res.status(404).json({ error: 'Not found' });
        res.json(laureate);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;