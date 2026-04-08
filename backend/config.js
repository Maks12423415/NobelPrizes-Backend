module.exports = {
  MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017',
  DB_NAME: process.env.DB_NAME || '4pro',
  COLLECTION: process.env.COLLECTION || 'nobel',
};
