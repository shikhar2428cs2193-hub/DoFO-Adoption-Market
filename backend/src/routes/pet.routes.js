const express = require('express');
const {
  getPets,
  getFeaturedPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
} = require('../controllers/pet.controller');
const { verifyFirebaseToken } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { createPetSchema } = require('./validators');

const router = express.Router();

// Public routes
router.get('/', getPets);
router.get('/featured', getFeaturedPets);
router.get('/:id', getPetById);

// Authenticated routes
router.post('/', verifyFirebaseToken, validate(createPetSchema), createPet);
router.patch('/:id', verifyFirebaseToken, updatePet);
router.delete('/:id', verifyFirebaseToken, deletePet);

module.exports = router;
