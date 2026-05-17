require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const connectDB = require('./config/db');

const updateAdmin = async () => {
    try {
        console.log('Starting admin update process...');
        await connectDB();
        console.log('DB connection handled.');
        
        const email = 'iftafaisaluiu@gmail.com';
        const password = 'adminpassword'; 
        
        console.log(`Searching for user: ${email}`);
        let user = await User.findOne({ email });
        
        if (user) {
            user.role = 'admin';
            user.isVerified = true;
            await user.save();
            console.log(`User ${email} updated to admin role.`);
        } else {
            const hashedPassword = await bcrypt.hash(password, 10);
            user = new User({
                email,
                password: hashedPassword,
                isVerified: true,
                role: 'admin'
            });
            await user.save();
            console.log(`New admin user ${email} created.`);
        }
        
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

updateAdmin();
