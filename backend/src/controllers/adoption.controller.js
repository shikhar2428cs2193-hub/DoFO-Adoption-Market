const Adoption = require('../models/adoption.model');
const Pet = require('../models/pet.model');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Submit an Adoption Application or Marketplace Inquiry
 * POST /api/v1/adoptions
 */
const createRequest = async (req, res, next) => {
  try {
    const { petId, message, phone, housingType, hasOtherPets } = req.body;

    const pet = await Pet.findById(petId);
    if (!pet) {
      return errorResponse(res, 'Pet listing not found', 404);
    }

    if (pet.owner.toString() === req.user._id.toString()) {
      return errorResponse(res, 'You cannot apply to adopt or buy your own listing', 400);
    }

    const application = await Adoption.create({
      pet: pet._id,
      applicant: req.user._id,
      sellerOrShelter: pet.owner,
      type: pet.type === 'marketplace' ? 'marketplace_order' : 'adoption',
      message: message || '',
      phone: phone || req.user.phone || 'Not provided',
      housingType: housingType || 'Apartment',
      hasOtherPets: !!hasOtherPets,
    });

    return successResponse(res, application, 'Application submitted successfully', 201);
  } catch (error) {
    next(error);
  }
};

/**
 * Get My Submitted Requests
 * GET /api/v1/adoptions/my-requests
 */
const getMyRequests = async (req, res, next) => {
  try {
    const requests = await Adoption.find({ applicant: req.user._id })
      .populate('pet')
      .populate('sellerOrShelter', 'displayName email phone')
      .sort({ createdAt: -1 });

    return successResponse(res, requests, 'User adoption applications retrieved');
  } catch (error) {
    next(error);
  }
};

/**
 * Get Requests Received for my Listings
 * GET /api/v1/adoptions/incoming
 */
const getReceivedRequests = async (req, res, next) => {
  try {
    const requests = await Adoption.find({ sellerOrShelter: req.user._id })
      .populate('pet')
      .populate('applicant', 'displayName email phone photoURL')
      .sort({ createdAt: -1 });

    return successResponse(res, requests, 'Received applications retrieved');
  } catch (error) {
    next(error);
  }
};

/**
 * Update Application Status (Approve/Reject)
 * PATCH /api/v1/adoptions/:id/status
 */
const updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['pending', 'approved', 'rejected', 'completed', 'cancelled'].includes(status)) {
      return errorResponse(res, 'Invalid status update value', 400);
    }

    const application = await Adoption.findById(req.params.id);
    if (!application) {
      return errorResponse(res, 'Application not found', 404);
    }

    const isListingOwner = application.sellerOrShelter.toString() === req.user._id.toString();
    const isApplicant = application.applicant.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isListingOwner && !isAdmin && (!isApplicant || status !== 'cancelled')) {
      return errorResponse(res, 'Unauthorized to update this application status', 403);
    }

    application.status = status;
    await application.save();

    // If approved, update pet status to pending or adopted
    if (status === 'approved') {
      await Pet.findByIdAndUpdate(application.pet, { status: 'pending' });
    } else if (status === 'completed') {
      const pet = await Pet.findById(application.pet);
      if (pet) {
        pet.status = pet.type === 'marketplace' ? 'sold' : 'adopted';
        await pet.save();
      }
    }

    return successResponse(res, application, `Application status updated to ${status}`);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRequest,
  getMyRequests,
  getReceivedRequests,
  updateStatus,
};
