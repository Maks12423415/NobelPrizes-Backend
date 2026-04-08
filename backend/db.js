const { MongoClient } = require('mongodb');
require('dotenv').config();
const { MONGO_URI, DB_NAME } = require('./config');

let db;

async function connectDB() {
	const uri = MONGO_URI;
	const dbName = DB_NAME;
	const client = new MongoClient(uri);
	try {
		await client.connect();
		db = client.db(dbName);
		console.log(`MongoDB connected to '${db.databaseName}' (${uri.includes('localhost') ? 'local' : 'remote'})`);
		return db;
	} catch (err) {
		console.error('MongoDB connection error:', err.message || err);
		throw err;
	}
}

function getDB() { return db; }

module.exports = { connectDB, getDB };
