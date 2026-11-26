const mongoose = require('mongoose');

const petSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Listing title is required'],
      trim: true,
      maxlength: 120,
    },
    name: {
      type: String,
      required: [true, 'Pet name is required'],
      trim: true,
      maxlength: 50,
    },
    type: {
      type: String,
      enum: ['adoption', 'marketplace'],
      default: 'adoption',
      index: true,
    },
    species: {
      type: String,
      enum: ['Dog', 'Cat', 'Bird', 'Rabbit', 'Fish', 'Other'],
      default: 'Dog',
      index: true,
    },
    breed: {
      type: String,
      trim: true,
      default: 'Mixed',
    },
    age: {
      value: { type: Number, default: 1 },
      unit: { type: String, enum: ['weeks', 'months', 'years'], default: 'years' },
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Unknown'],
      default: 'Unknown',
    },
    size: {
      type: String,
      enum: ['Small', 'Medium', 'Large', 'Extra Large'],
      default: 'Medium',
    },
    price: {
      type: Number,
      default: 0,
      min: 0,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: 2000,
    },
    images: {
      type: [String],
      default: [],
    },
    location: {
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      zip: { type: String, default: '' },
    },
    status: {
      type: String,
      enum: ['available', 'pending', 'adopted', 'sold'],
      default: 'available',
      index: true,
    },
    health: {
      vaccinated: { type: Boolean, default: false },
      neutered: { type: Boolean, default: false },
      dewormed: { type: Boolean, default: false },
      specialNeeds: { type: Boolean, default: false },
      notes: { type: String, default: '' },
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    viewsCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

petSchema.index({ type: 1, species: 1, status: 1 });
petSchema.index({ price: 1 });
petSchema.index({ title: 'text', description: 'text', breed: 'text' });

module.exports = mongoose.model('Pet', petSchema);
