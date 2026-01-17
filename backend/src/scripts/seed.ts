import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { faker } from '@faker-js/faker';
import Lead from '../models/Lead';
import connectDB from '../config/db';

dotenv.config();

const seedLeads = async () => {
    try {
        await connectDB();

        console.log('Clearing existing leads...');
        await Lead.deleteMany({});

        const leads = [];
        const statuses = ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'];

        console.log('Generating 500 dummy leads...');
        for (let i = 0; i < 500; i++) {
            leads.push({
                name: faker.person.fullName(),
                email: faker.internet.email(),
                phone: faker.phone.number(),
                status: statuses[Math.floor(Math.random() * statuses.length)],
                createdAt: faker.date.past()
            });
        }

        await Lead.insertMany(leads);
        console.log('Leads seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding leads:', error);
        process.exit(1);
    }
};

seedLeads();
