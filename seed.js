require('dotenv').config();
const mongoose = require('mongoose');
const Event = require('./models/Event');

const sampleEvents = [
  {
    title: 'Music Fest 2025',
    description: 'An amazing music festival with top artists.',
    startDate: new Date('2025-09-15T18:00:00'),
    endDate: new Date('2025-09-15T23:00:00'),
    location: 'Central Park, NYC',
    capacity: 5000,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    tags: ['music', 'festival'],
    published: true,
  },
  {
    title: 'Tech Conference 2025',
    description: 'Join us for the biggest tech conference.',
    startDate: new Date('2025-10-05T09:00:00'),
    endDate: new Date('2025-10-07T17:00:00'),
    location: 'Silicon Valley, CA',
    capacity: 1200,
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
    tags: ['tech', 'conference'],
    published: true,
  },
  {
    title: 'Art Expo 2025',
    description: 'Explore modern art from around the world.',
    startDate: new Date('2025-11-20T10:00:00'),
    endDate: new Date('2025-11-25T18:00:00'),
    location: 'Downtown Gallery, LA',
    capacity: 800,
    image: 'https://images.unsplash.com/photo-1529101091764-c3526daf38fe',
    tags: ['art', 'expo'],
    published: true,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    const count = await Event.countDocuments();
    if (count > 0) {
      console.log('Events already seeded');
      process.exit(0);
    }

    await Event.insertMany(sampleEvents);
    console.log('Sample events seeded');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();