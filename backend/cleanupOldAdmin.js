require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');

const cleanup = async () => {
    try {
        await connectDB();
        const email = 'admin@roboexpress.com';
        const result = await User.deleteOne({ email });
        console.log(`Deleted old admin ${email}:`, result);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

cleanup();
