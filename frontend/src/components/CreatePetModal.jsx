'use client';

import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { api } from '../lib/api';
import { X, Upload, Sparkles, Plus } from 'lucide-react';

export default function CreatePetModal({ onCreated }) {
  const {
    isCreateModalOpen,
    setIsCreateModalOpen,
    token,
    showToast,
  } = useStore();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    name: '',
    type: 'adoption',
    species: 'Dog',
    breed: '',
    ageValue: 1,
    ageUnit: 'years',
    gender: 'Male',
    size: 'Medium',
    price: 0,
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800',
    city: '',
    state: '',
    vaccinated: true,
    neutered: true,
  });

  if (!isCreateModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        title: formData.title,
        name: formData.name,
        type: formData.type,
        species: formData.species,
        breed: formData.breed || 'Mixed',
        age: {
          value: Number(formData.ageValue) || 1,
          unit: formData.ageUnit,
        },
        gender: formData.gender,
        size: formData.size,
        price: formData.type === 'adoption' ? 0 : Number(formData.price) || 0,
        description: formData.description,
        images: formData.imageUrl ? [formData.imageUrl] : [],
        location: {
          city: formData.city || 'Austin',
          state: formData.state || 'TX',
        },
        health: {
          vaccinated: formData.vaccinated,
          neutered: formData.neutered,
        },
      };

      const res = await api.createPet(payload, token);

      if (res.success) {
        showToast('Pet listing posted successfully! You earned +25 points!');
        setIsCreateModalOpen(false);
        if (onCreated) onCreated();
      } else {
        showToast(res.message || 'Failed to create listing', 'error');
      }
    } catch (err) {
      showToast(err.message || 'An error occurred', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-orange-100 text-orange-600">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Post a Pet Listing</h3>
              <p className="text-xs text-gray-500">Put a companion up for adoption or list in marketplace</p>
            </div>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(false)}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 sm:p-8 space-y-4 text-xs sm:text-sm">
          {/* Type Toggle */}
          <div className="flex gap-3 p-1 bg-gray-100 rounded-2xl">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'adoption', price: 0 })}
              className={`flex-1 py-2 rounded-xl font-bold transition-all ${
                formData.type === 'adoption'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🐾 Free Adoption
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'marketplace' })}
              className={`flex-1 py-2 rounded-xl font-bold transition-all ${
                formData.type === 'marketplace'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🛍️ Marketplace Sale
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Listing Headline *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Playful Beagle Puppy looking for home"
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Pet Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Charlie"
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Species</label>
              <select
                value={formData.species}
                onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white"
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Bird">Bird</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Breed</label>
              <input
                type="text"
                value={formData.breed}
                onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                placeholder="Mixed"
                className="w-full px-3 py-2 rounded-xl border border-gray-200"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Age</label>
              <div className="flex gap-1">
                <input
                  type="number"
                  min="0"
                  value={formData.ageValue}
                  onChange={(e) => setFormData({ ...formData, ageValue: e.target.value })}
                  className="w-16 px-2 py-2 rounded-xl border border-gray-200"
                />
                <select
                  value={formData.ageUnit}
                  onChange={(e) => setFormData({ ...formData, ageUnit: e.target.value })}
                  className="w-full px-1 py-2 rounded-xl border border-gray-200 bg-white"
                >
                  <option value="months">mos</option>
                  <option value="years">yrs</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Unknown">Unknown</option>
              </select>
            </div>
          </div>

          {formData.type === 'marketplace' && (
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Price ($USD) *</label>
              <input
                type="number"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">City</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Austin"
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200"
              />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 mb-1">State</label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                placeholder="TX"
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Photo Image URL</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Description & Story *</label>
            <textarea
              rows={4}
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Tell about the pet's temperament, health, routine, and ideal home..."
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200"
            />
          </div>

          <div className="flex gap-4 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.vaccinated}
                onChange={(e) => setFormData({ ...formData, vaccinated: e.target.checked })}
                className="w-4 h-4 text-orange-600 rounded"
              />
              <span className="font-medium text-gray-700">Vaccinated</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.neutered}
                onChange={(e) => setFormData({ ...formData, neutered: e.target.checked })}
                className="w-4 h-4 text-orange-600 rounded"
              />
              <span className="font-medium text-gray-700">Spayed / Neutered</span>
            </label>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Publish Listing (+25 pts)</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
