const mongoose = require('mongoose');

// Handle mongoose deprecation warning
mongoose.set('strictQuery', false);

const MONGO_URI = process.env.MONGO_URI;

const connectDatabase = () => {
    if (!MONGO_URI) {
        console.error('ERROR: MONGO_URI environment variable is not set in config/config.env');
        process.exit(1);
    }

    mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
        .then(() => {
            console.log("MongoDB Connected Successfully");
        })
        .catch((err) => {
            console.error('MongoDB Connection Error:', err.message);
            process.exit(1);
        });
}

module.exports = connectDatabase;