'use client';

import React from 'react';
import { useStore } from '../store/useStore';
import { X, MapPin, Calendar, Heart, ShieldCheck, CheckCircle2, User, Phone, Mail } from 'lucide-react';

export default function PetDetailModal() {
  const {
    selectedPet,
    setSelectedPet,
    user,
    setIsAuthModalOpen,
    setIsAdoptModalOpen,
  } = useStore();

  if (!selectedPet) return null;

  const isAdoption = selectedPet.type === 'adoption';
  const mainImage = selectedPet.images && selectedPet.images.length > 0
    ? selectedPet.images[0]
    : 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={() => setSelectedPet(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-gray-700 shadow-md transition-all hover:scale-105"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content Container (Scrollable) */}
        <div className="overflow-y-auto">
          {/* Header Image */}
          <div className="relative h-72 sm:h-96 w-full bg-gray-100">
            <img
              src={mainImage}
              alt={selectedPet.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 flex gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-md ${
                isAdoption ? 'bg-emerald-600' : 'bg-blue-600'
              }`}>
                {isAdoption ? 'Available for Adoption' : 'Marketplace Listing'}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-white text-gray-900 shadow-md">
                {isAdoption || selectedPet.price === 0 ? 'Free' : `$${selectedPet.price}`}
              </span>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-extrabold text-gray-900">
                  {selectedPet.name}
                </h2>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800">
                  {selectedPet.species}
                </span>
              </div>
              <p className="text-gray-500 font-medium text-sm mt-1">
                {selectedPet.breed || 'Mixed'} • {selectedPet.gender} • {selectedPet.size}
              </p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100 text-center">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Age</span>
                <p className="font-bold text-gray-800 text-sm mt-0.5">
                  {selectedPet.age?.value} {selectedPet.age?.unit}
                </p>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Gender</span>
                <p className="font-bold text-gray-800 text-sm mt-0.5">{selectedPet.gender}</p>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Size</span>
                <p className="font-bold text-gray-800 text-sm mt-0.5">{selectedPet.size}</p>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Location</span>
                <p className="font-bold text-gray-800 text-sm mt-0.5 truncate px-1">
                  {selectedPet.location?.city || 'Flexible'}
                </p>
              </div>
            </div>

            {/* Health Checklist */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                Health & Wellness
              </h4>
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {selectedPet.health?.vaccinated ? 'Vaccinated' : 'Vaccination in progress'}
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {selectedPet.health?.neutered ? 'Spayed / Neutered' : 'Not neutered'}
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 text-xs font-semibold border border-purple-100">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {selectedPet.health?.dewormed ? 'Dewormed' : 'Health check current'}
                </div>
              </div>
            </div>

            {/* Full Story */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                About {selectedPet.name}
              </h4>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {selectedPet.description}
              </p>
            </div>

            {/* Owner / Shelter Box */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-orange-50/60 border border-orange-100">
              <div className="flex items-center gap-3">
                <img
                  src={selectedPet.owner?.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                  alt="Owner"
                  className="w-12 h-12 rounded-full object-cover border-2 border-orange-400"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 text-sm">
                      {selectedPet.owner?.displayName || 'Pet Guardian'}
                    </span>
                    {selectedPet.owner?.isPremium && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-200 text-amber-900">
                        VIP Champion
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-gray-500">Verified Listing Owner</span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                onClick={() => {
                  if (!user) {
                    setIsAuthModalOpen(true);
                  } else {
                    setIsAdoptModalOpen(true);
                  }
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-base shadow-lg shadow-orange-500/25 hover:from-orange-600 hover:to-amber-600 transition-all active:scale-[0.99] flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5 fill-current" />
                <span>
                  {isAdoption ? `Apply to Adopt ${selectedPet.name}` : `Inquire / Purchase ${selectedPet.name}`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
