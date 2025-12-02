const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/userModel');
const connectDB = require('./config/db');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

connectDB();

const importData = async () => {
    try {
        // Check if admin exists
        const userExists = await User.findOne({ email: 'admin@example.com' });

        if (userExists) {
            console.log('Admin user already exists');
            process.exit();
        }

        const adminUser = {
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'password123', // The pre-save hook in userModel will hash this
            isAdmin: true,
        };

        await User.create(adminUser);

        console.log('Admin User Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
