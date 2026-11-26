const { z } = require('zod');

const updateProfileSchema = {
  body: z.object({
    displayName: z.string().min(2).max(50).optional(),
    phone: z.string().max(20).optional(),
    bio: z.string().max(500).optional(),
    photoURL: z.string().url().or(z.string().length(0)).optional(),
    location: z
      .object({
        city: z.string().optional(),
        state: z.string().optional(),
        address: z.string().optional(),
      })
      .optional(),
  }),
};

const updateUserRoleSchema = {
  body: z.object({
    role: z.enum(['user', 'admin'], {
      required_error: 'Role is required and must be either user or admin',
    }),
  }),
  params: z.object({
    id: z.string().min(1, 'User ID is required'),
  }),
};

const createPetSchema = {
  body: z.object({
    title: z.string().min(3).max(120),
    name: z.string().min(1).max(50),
    type: z.enum(['adoption', 'marketplace']).default('adoption'),
    species: z.enum(['Dog', 'Cat', 'Bird', 'Rabbit', 'Fish', 'Other']),
    breed: z.string().optional(),
    age: z
      .object({
        value: z.number().nonnegative(),
        unit: z.enum(['weeks', 'months', 'years']),
      })
      .optional(),
    gender: z.enum(['Male', 'Female', 'Unknown']).optional(),
    size: z.enum(['Small', 'Medium', 'Large', 'Extra Large']).optional(),
    price: z.number().nonnegative().default(0),
    description: z.string().min(10).max(2000),
    images: z.array(z.string()).default([]),
    location: z
      .object({
        city: z.string().optional(),
        state: z.string().optional(),
        zip: z.string().optional(),
      })
      .optional(),
    health: z
      .object({
        vaccinated: z.boolean().optional(),
        neutered: z.boolean().optional(),
        dewormed: z.boolean().optional(),
        specialNeeds: z.boolean().optional(),
        notes: z.string().optional(),
      })
      .optional(),
  }),
};

const createAdoptionSchema = {
  body: z.object({
    petId: z.string().min(1, 'Pet ID is required'),
    message: z.string().max(1000).optional(),
    phone: z.string().min(5, 'Valid phone number is required'),
    housingType: z.enum(['House', 'Apartment', 'Condo', 'Farm', 'Other']).optional(),
    hasOtherPets: z.boolean().optional(),
  }),
};

module.exports = {
  updateProfileSchema,
  updateUserRoleSchema,
  createPetSchema,
  createAdoptionSchema,
};
