'use client';

import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { api } from '../lib/api';
import { X, Send, Heart, Home, Phone, MessageSquare } from 'lucide-react';

export default function AdoptionModal() {
  const {
    selectedPet,
    isAdoptModalOpen,
    setIsAdoptModalOpen,
    setSelectedPet,
    token,
    user,
    showToast,
  } = useStore();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    message: '',
    phone: (user && user.phone) || '',
    housingType: 'Apartment',
    hasOtherPets: false,
  });

  if (!isAdoptModalOpen || !selectedPet) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        petId: selectedPet._id,
        message: formData.message,
        phone: formData.phone || '555-0100',
        housingType: formData.housingType,
        hasOtherPets: formData.hasOtherPets,
      };

      const res = await api.createAdoption(payload, token);

      if (res.success) {
        showToast(
          selectedPet.type === 'adoption'
            ? 'Adoption application sent to shelter! They will review it soon.'
            : 'Inquiry sent to seller!'
        );
        setIsAdoptModalOpen(false);
        setSelectedPet(null);
      } else {
        showToast(res.message || 'Failed to submit application', 'error');
      }
    } catch (err) {
      showToast(err.message || 'Error sending request', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8">
        <button
          onClick={() => setIsAdoptModalOpen(false)}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 rounded-xl bg-orange-100 text-orange-600">
            <Heart className="w-5 h-5 fill-current" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">
            Adopt {selectedPet.name}
          </h3>
        </div>
        <p className="text-xs text-gray-500 mb-6">
          Submit your home and lifestyle details to the caregiver.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-gray-400" />
              Contact Phone Number *
            </label>
            <input
              type="text"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+1 (555) 000-0000"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 text-gray-400" />
              Living Situation / Housing
            </label>
            <select
              value={formData.housingType}
              onChange={(e) => setFormData({ ...formData, housingType: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-500 bg-white"
            >
              <option value="Apartment">Apartment</option>
              <option value="House">House with Yard</option>
              <option value="Condo">Condo</option>
              <option value="Farm">Farm / Acreage</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="hasOtherPets"
              checked={formData.hasOtherPets}
              onChange={(e) => setFormData({ ...formData, hasOtherPets: e.target.checked })}
              className="w-4 h-4 text-orange-600 rounded border-gray-300 focus:ring-orange-500"
            />
            <label htmlFor="hasOtherPets" className="text-xs font-medium text-gray-700 select-none">
              I currently have other pets at home
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-gray-400" />
              Note for Caregiver (Optional)
            </label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell them a little about your routine, family, or experience with pets..."
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm shadow-md shadow-orange-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Application</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
