const express = require('express');
const router = express.Router();
const { getDB } = require('../db');
const { COLLECTION } = require('../config');

router.get('/categories', async (req, res) => {
  try {
    const db = getDB();
    const pipeline = [
      { $unwind: '$prizes' },
      { $group: { _id: '$prizes.category', laureates: { $addToSet: '$_id' } } },
      { $project: { category: '$_id', count: { $size: '$laureates' } } },
      { $sort: { count: -1 } }
    ];
    const result = await db.collection(COLLECTION).aggregate(pipeline).toArray();
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/countries', async (req, res) => {
  try {
    const db = getDB();
    const pipeline = [
      {
        $match: {
          bornCountryCode: { $exists: true, $ne: null, $ne: '' }
        }
      },
      {
        $group: {
          _id: '$bornCountryCode',
          count: { $sum: 1 },
          country: { $first: '$bornCountry' }
        }
      },
      { $sort: { count: -1 } }
    ];
    const result = await db.collection(COLLECTION).aggregate(pipeline).toArray();
    res.json(result.map(r => ({
      country: r.country,
      countryCode: r._id,
      count: r.count
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


router.get('/years', async (req, res) => {
  try {
    const db = getDB();
    const pipeline = [
      { $unwind: '$prizes' },
      { $group: { _id: '$prizes.year', count: { $sum: 1 } } },
      { $project: { year: '$_id', count: 1 } },
      { $sort: { year: 1 } }
    ];
    const result = await db.collection(COLLECTION).aggregate(pipeline).toArray();
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;