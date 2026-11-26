require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/user.model');
const Pet = require('../models/pet.model');
const logger = require('../config/logger');

const seedDatabase = async () => {
  try {
    const connUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/dofo_db';
    await mongoose.connect(connUri);
    logger.info('Connected to MongoDB for database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Pet.deleteMany({});
    logger.info('Cleared existing users and pet listings.');

    // Seed Users (including Premium and Leaderboard champions)
    const usersData = [
      {
        firebaseUid: 'demo_admin_uid_01',
        email: 'admin@dofo.pet',
        displayName: 'Elena Vance (Super Admin)',
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
        role: 'admin',
        isPremium: true,
        points: 1250,
        phone: '+1-555-0199',
        location: { city: 'San Francisco', state: 'CA' },
        bio: 'Animal welfare advocate and DoFo platform lead.',
      },
      {
        firebaseUid: 'user_sarah_101',
        email: 'sarah.jenkins@example.com',
        displayName: 'Sarah Jenkins',
        photoURL: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
        role: 'user',
        isPremium: true,
        points: 980,
        phone: '+1-555-0142',
        location: { city: 'Austin', state: 'TX' },
        bio: 'Rescued 14 foster kittens and counting! Volunteer at Austin Pets Alive.',
      },
      {
        firebaseUid: 'user_marcus_102',
        email: 'marcus.chen@example.com',
        displayName: 'Dr. Marcus Chen',
        photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
        role: 'user',
        isPremium: true,
        points: 840,
        phone: '+1-555-0178',
        location: { city: 'Seattle', state: 'WA' },
        bio: 'Veterinarian providing health checks and community pet care advice.',
      },
      {
        firebaseUid: 'user_priya_103',
        email: 'priya.sharma@example.com',
        displayName: 'Priya Sharma',
        photoURL: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
        role: 'user',
        isPremium: false,
        points: 620,
        phone: '+1-555-0185',
        location: { city: 'Chicago', state: 'IL' },
        bio: 'Golden Retriever lover & certified positive reinforcement trainer.',
      },
      {
        firebaseUid: 'user_alex_104',
        email: 'alex.rivera@example.com',
        displayName: 'Alex Rivera',
        photoURL: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
        role: 'user',
        isPremium: false,
        points: 410,
        location: { city: 'Denver', state: 'CO' },
        bio: 'Outdoor explorer with two rescue border collies.',
      },
      {
        firebaseUid: 'user_lisa_105',
        email: 'lisa.wong@example.com',
        displayName: 'Lisa Wong',
        photoURL: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200',
        role: 'user',
        isPremium: true,
        points: 390,
        location: { city: 'New York', state: 'NY' },
        bio: 'Urban cat foster parent and shelter volunteer.',
      },
    ];

    const createdUsers = await User.insertMany(usersData);
    logger.info(`Seeded ${createdUsers.length} users with leaderboard scores.`);

    const adminUser = createdUsers[0];
    const sarahUser = createdUsers[1];
    const marcusUser = createdUsers[2];

    // Seed Pets (Adoption & Marketplace listings)
    const petsData = [
      {
        title: 'Loving Golden Retriever looking for a family',
        name: 'Milo',
        type: 'adoption',
        species: 'Dog',
        breed: 'Golden Retriever',
        age: { value: 2, unit: 'years' },
        gender: 'Male',
        size: 'Large',
        price: 0,
        description: 'Milo is an affectionate, energetic, and house-trained Golden Retriever. He loves fetch, gentle walks, and cuddling with kids. Fully vaccinated and microchipped.',
        images: [
          'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800',
          'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=800',
        ],
        location: { city: 'Austin', state: 'TX', zip: '78701' },
        status: 'available',
        health: { vaccinated: true, neutered: true, dewormed: true, specialNeeds: false, notes: 'Very healthy, loves running in grass' },
        owner: sarahUser._id,
        featured: true,
        viewsCount: 342,
      },
      {
        title: 'Calm & Sweet Siamese Companion',
        name: 'Luna',
        type: 'adoption',
        species: 'Cat',
        breed: 'Siamese',
        age: { value: 1, unit: 'years' },
        gender: 'Female',
        size: 'Small',
        price: 0,
        description: 'Luna is a vocal and charming Siamese beauty who loves sunbathing and purring loudly in your lap. Great for quiet apartments.',
        images: [
          'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800',
          'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=800',
        ],
        location: { city: 'Seattle', state: 'WA', zip: '98101' },
        status: 'available',
        health: { vaccinated: true, neutered: true, dewormed: true, specialNeeds: false },
        owner: marcusUser._id,
        featured: true,
        viewsCount: 288,
      },
      {
        title: 'Playful French Bulldog Pup',
        name: 'Rocky',
        type: 'marketplace',
        species: 'Dog',
        breed: 'French Bulldog',
        age: { value: 4, unit: 'months' },
        gender: 'Male',
        size: 'Small',
        price: 450,
        description: 'Purebred French Bulldog puppy from certified ethical breeding line. Health certified, first rounds of shots completed, pedigree papers included.',
        images: [
          'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800',
          'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800',
        ],
        location: { city: 'San Francisco', state: 'CA', zip: '94103' },
        status: 'available',
        health: { vaccinated: true, neutered: false, dewormed: true, specialNeeds: false },
        owner: adminUser._id,
        featured: true,
        viewsCount: 512,
      },
      {
        title: 'Gentle Lop-Eared Bunny',
        name: 'Clover',
        type: 'adoption',
        species: 'Rabbit',
        breed: 'Holland Lop',
        age: { value: 8, unit: 'months' },
        gender: 'Female',
        size: 'Small',
        price: 0,
        description: 'Clover is a sweet, litter-box trained lop bunny. Comes with initial hay supply, pen, and grooming brush. Looking for an indoor home.',
        images: [
          'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800',
        ],
        location: { city: 'Denver', state: 'CO', zip: '80201' },
        status: 'available',
        health: { vaccinated: true, neutered: true, dewormed: true, specialNeeds: false },
        owner: sarahUser._id,
        featured: false,
        viewsCount: 145,
      },
      {
        title: 'Colorful Singing Canary Pair',
        name: 'Sunny & Pip',
        type: 'marketplace',
        species: 'Bird',
        breed: 'Yellow Canary',
        age: { value: 1, unit: 'years' },
        gender: 'Male',
        size: 'Small',
        price: 85,
        description: 'Bonded pair of healthy, singing canaries. Comes with spacious flight cage, natural perches, and organic birdseed mix.',
        images: [
          'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800',
        ],
        location: { city: 'Chicago', state: 'IL', zip: '60601' },
        status: 'available',
        health: { vaccinated: true, neutered: false, dewormed: true, specialNeeds: false },
        owner: marcusUser._id,
        featured: false,
        viewsCount: 95,
      },
      {
        title: 'Fluffy Maine Coon Kitten',
        name: 'Oliver',
        type: 'marketplace',
        species: 'Cat',
        breed: 'Maine Coon',
        age: { value: 5, unit: 'months' },
        gender: 'Male',
        size: 'Medium',
        price: 350,
        description: 'Gorgeous silver-tabby Maine Coon kitten with huge paws and friendly personality. Microchipped, vet checked, and very playful.',
        images: [
          'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800',
        ],
        location: { city: 'Austin', state: 'TX', zip: '78704' },
        status: 'available',
        health: { vaccinated: true, neutered: true, dewormed: true, specialNeeds: false },
        owner: sarahUser._id,
        featured: true,
        viewsCount: 420,
      },
    ];

    const createdPets = await Pet.insertMany(petsData);
    logger.info(`Seeded ${createdPets.length} pet adoption & marketplace listings.`);

    logger.info('Database seeding completed successfully! ✨');
    process.exit(0);
  } catch (error) {
    logger.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
