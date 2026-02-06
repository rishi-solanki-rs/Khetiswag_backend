const mongoose = require('mongoose');
const User = require('../models/userModel');
const Product = require('../models/productModel');
const Order = require('../models/orderModel');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../config/config.env') });

// Function to clear database
const clearDatabase = async () => {
    try {
        // Connect to MongoDB
        mongoose.set('strictQuery', false);
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log('MongoDB Connected for Clearing...');

        // Clear all collections
        console.log('Clearing database...');
        await User.deleteMany();
        await Product.deleteMany();
        await Order.deleteMany();
        
        console.log('✅ Database cleared successfully!');
        
        mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('Error clearing database:', error);
        process.exit(1);
    }
};

// Run clear
clearDatabase();
