const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema(
  {
    pet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Pet',
      required: true,
      index: true,
    },
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    sellerOrShelter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['adoption', 'marketplace_order'],
      default: 'adoption',
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'completed', 'cancelled'],
      default: 'pending',
      index: true,
    },
    message: {
      type: String,
      maxlength: 1000,
      default: '',
    },
    phone: {
      type: String,
      required: [true, 'Contact phone is required'],
    },
    housingType: {
      type: String,
      enum: ['House', 'Apartment', 'Condo', 'Farm', 'Other'],
      default: 'Apartment',
    },
    hasOtherPets: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Adoption', adoptionSchema);
