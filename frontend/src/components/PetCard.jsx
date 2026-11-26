'use client';

import React from 'react';
import { useStore } from '../store/useStore';
import { MapPin, Calendar, Heart, ShieldCheck } from 'lucide-react';

export default function PetCard({ pet }) {
  const { setSelectedPet } = useStore();

  const isAdoption = pet.type === 'adoption';
  const mainImage = pet.images && pet.images.length > 0
    ? pet.images[0]
    : 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600';

  return (
    <div
      onClick={() => setSelectedPet(pet)}
      className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col"
    >
      {/* Image & Badges */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          src={mainImage}
          alt={pet.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Type Badge */}
        <div className="absolute top-3 left-3 flex gap-2">
          {isAdoption ? (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-md flex items-center gap-1">
              <Heart className="w-3 h-3 fill-current" /> Adoption
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-600 text-white shadow-md">
              Marketplace
            </span>
          )}

          {pet.featured && (
            <span className="px-2 py-1 rounded-full text-xs font-bold bg-amber-500 text-white shadow-md">
              ⭐ Featured
            </span>
          )}
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-3 right-3">
          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-white/95 text-gray-900 shadow-lg backdrop-blur-sm">
            {isAdoption || pet.price === 0 ? 'Free' : `$${pet.price}`}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-orange-600 transition-colors">
              {pet.name}
            </h3>
            <p className="text-xs font-medium text-gray-500">{pet.breed || pet.species}</p>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded-full font-medium bg-gray-100 text-gray-600">
            {pet.species}
          </span>
        </div>

        <p className="text-xs text-gray-600 line-clamp-2 mt-2 leading-relaxed">
          {pet.description}
        </p>

        {/* Footer info */}
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-medium">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>
              {pet.age ? `${pet.age.value} ${pet.age.unit}` : 'Age unknown'}
            </span>
          </div>

          <div className="flex items-center gap-1 truncate max-w-[120px]">
            <MapPin className="w-3.5 h-3.5 text-gray-400" />
            <span className="truncate">
              {pet.location?.city ? `${pet.location.city}, ${pet.location.state || ''}` : 'Location open'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
