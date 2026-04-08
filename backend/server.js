const express = require('express');
const cors = require('cors');
const { connectDB } = require('./db');
const laureatesRouter = require('./routes/laureates');
const statsRouter = require('./routes/stats');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/laureates', laureatesRouter);
app.use('/api/stats', statsRouter);

const PORT = process.env.PORT || 4000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('DB connection failed', err);
    process.exit(1);
  });

module.exports = app;
