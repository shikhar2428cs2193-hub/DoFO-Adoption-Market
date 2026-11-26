const Pet = require('../models/pet.model');
const User = require('../models/user.model');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Get all Pets (Adoption & Marketplace browsing)
 * GET /api/v1/pets
 */
const getPets = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      type,
      species,
      status = 'available',
      search,
      minPrice,
      maxPrice,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    const query = {};

    if (type && ['adoption', 'marketplace'].includes(type)) {
      query.type = type;
    }
    if (species && species !== 'All') {
      query.species = species;
    }
    if (status && status !== 'all') {
      query.status = status;
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { name: { $regex: search, $options: 'i' } },
        { breed: { $regex: search, $options: 'i' } },
        { 'location.city': { $regex: search, $options: 'i' } },
      ];
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const [total, pets] = await Promise.all([
      Pet.countDocuments(query),
      Pet.find(query)
        .populate('owner', 'displayName photoURL isPremium email')
        .sort(sortOptions)
        .skip(skip)
        .limit(limitNum)
        .lean(),
    ]);

    const totalPages = Math.ceil(total / limitNum) || 1;

    return successResponse(
      res,
      pets,
      'Pets fetched successfully',
      200,
      {
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages,
          hasNextPage: pageNum < totalPages,
          hasPrevPage: pageNum > 1,
        },
      }
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Get Featured Pets for Adoption / Marketplace
 * GET /api/v1/pets/featured
 */
const getFeaturedPets = async (req, res, next) => {
  try {
    const featured = await Pet.find({ status: 'available' })
      .populate('owner', 'displayName photoURL isPremium')
      .sort({ featured: -1, viewsCount: -1, createdAt: -1 })
      .limit(6)
      .lean();

    return successResponse(res, featured, 'Featured pets retrieved');
  } catch (error) {
    next(error);
  }
};

/**
 * Get Pet by ID
 * GET /api/v1/pets/:id
 */
const getPetById = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id).populate(
      'owner',
      'displayName photoURL isPremium email phone location createdAt'
    );

    if (!pet) {
      return errorResponse(res, 'Pet listing not found', 404);
    }

    // Increment views
    await Pet.findByIdAndUpdate(req.params.id, { $inc: { viewsCount: 1 } });

    return successResponse(res, pet, 'Pet listing details retrieved');
  } catch (error) {
    next(error);
  }
};

/**
 * Create New Pet Listing
 * POST /api/v1/pets
 */
const createPet = async (req, res, next) => {
  try {
    const petData = {
      ...req.body,
      owner: req.user._id,
    };

    const newPet = await Pet.create(petData);

    // Reward user with activity points
    await User.findByIdAndUpdate(req.user._id, { $inc: { points: 25 } });

    return successResponse(res, newPet, 'Pet listing created successfully', 201);
  } catch (error) {
    next(error);
  }
};

/**
 * Update Pet Listing
 * PATCH /api/v1/pets/:id
 */
const updatePet = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) {
      return errorResponse(res, 'Pet listing not found', 404);
    }

    const isOwner = pet.owner.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return errorResponse(res, 'You are not authorized to update this listing', 403);
    }

    const updatedPet = await Pet.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    return successResponse(res, updatedPet, 'Pet listing updated successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Delete Pet Listing
 * DELETE /api/v1/pets/:id
 */
const deletePet = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) {
      return errorResponse(res, 'Pet listing not found', 404);
    }

    const isOwner = pet.owner.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return errorResponse(res, 'You are not authorized to delete this listing', 403);
    }

    await Pet.findByIdAndDelete(req.params.id);

    return successResponse(res, null, 'Pet listing removed successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPets,
  getFeaturedPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
};
