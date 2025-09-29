const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Resource = require('../models/Resource');
const ForumPost = require('../models/ForumPost');
const Screening = require('../models/Screening');
const Appointment = require('../models/Appointment');
const ChatSession = require('../models/ChatSession');

// Import sample data
const {
  sampleUsers,
  sampleResources,
  sampleForumPosts,
  sampleScreenings,
  sampleAppointments,
  sampleChatSessions
} = require('../data/sample-data');

async function seedData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/campus-mental-health');
    console.log('Connected to MongoDB');

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Resource.deleteMany({});
    await ForumPost.deleteMany({});
    await Screening.deleteMany({});
    await Appointment.deleteMany({});
    await ChatSession.deleteMany({});

    // Seed users
    console.log('Seeding users...');
    const users = [];
    for (const userData of sampleUsers) {
      const user = new User(userData);
      await user.save();
      users.push(user);
      console.log(`Created user: ${user.firstName} ${user.lastName}`);
    }

    // Seed resources
    console.log('Seeding resources...');
    for (const resourceData of sampleResources) {
      const resource = new Resource(resourceData);
      await resource.save();
      console.log(`Created resource: ${resource.title}`);
    }

    // Seed forum posts
    console.log('Seeding forum posts...');
    for (const postData of sampleForumPosts) {
      // Find the author user
      const author = users.find(u => u.studentId === postData.authorId);
      if (author) {
        const post = new ForumPost({
          ...postData,
          authorId: author._id
        });
        await post.save();
        console.log(`Created forum post: ${post.title}`);
      }
    }

    // Seed screenings
    console.log('Seeding screenings...');
    for (const screeningData of sampleScreenings) {
      const user = users.find(u => u.studentId === screeningData.userId);
      if (user) {
        const screening = new Screening({
          ...screeningData,
          userId: user._id
        });
        await screening.save();
        console.log(`Created screening for user: ${user.firstName}`);
      }
    }

    // Seed appointments
    console.log('Seeding appointments...');
    for (const appointmentData of sampleAppointments) {
      const student = users.find(u => u.studentId === appointmentData.studentId);
      const counselor = users.find(u => u.studentId === appointmentData.counselorId);
      
      if (student && counselor) {
        const appointment = new Appointment({
          ...appointmentData,
          studentId: student._id,
          counselorId: counselor._id
        });
        await appointment.save();
        console.log(`Created appointment between ${student.firstName} and ${counselor.firstName}`);
      }
    }

    // Seed chat sessions
    console.log('Seeding chat sessions...');
    for (const sessionData of sampleChatSessions) {
      const user = users.find(u => u.studentId === sessionData.userId);
      if (user) {
        const session = new ChatSession({
          ...sessionData,
          userId: user._id
        });
        await session.save();
        console.log(`Created chat session for user: ${user.firstName}`);
      }
    }

    console.log('✅ Data seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`- Users: ${users.length}`);
    console.log(`- Resources: ${sampleResources.length}`);
    console.log(`- Forum Posts: ${sampleForumPosts.length}`);
    console.log(`- Screenings: ${sampleScreenings.length}`);
    console.log(`- Appointments: ${sampleAppointments.length}`);
    console.log(`- Chat Sessions: ${sampleChatSessions.length}`);

    console.log('\n🔑 Test Accounts:');
    console.log('Student: rajesh.kumar@university.edu / password123');
    console.log('Counselor: dr.smith@university.edu / password123');
    console.log('Admin: admin@university.edu / admin123');

  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the seeding function
if (require.main === module) {
  seedData();
}

module.exports = seedData;
