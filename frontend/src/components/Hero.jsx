'use client';

import React from 'react';
import { useStore } from '../store/useStore';
import { Search, Sparkles, Dog, Cat, Bird, Rabbit, LayoutGrid } from 'lucide-react';

const categories = [
  { label: 'All', icon: LayoutGrid, species: 'All' },
  { label: 'Dogs', icon: Dog, species: 'Dog' },
  { label: 'Cats', icon: Cat, species: 'Cat' },
  { label: 'Birds', icon: Bird, species: 'Bird' },
  { label: 'Rabbits', icon: Rabbit, species: 'Rabbit' },
];

export default function Hero() {
  const {
    searchQuery,
    setSearchQuery,
    selectedSpecies,
    setSelectedSpecies,
    activeTab,
    setActiveTab,
  } = useStore();

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-orange-50/80 via-white to-white py-12 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold mb-4 animate-fade-in shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-orange-500" />
          <span>Over 2,400+ Happy Adoptions & Ethical Marketplace</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight">
          Find Your Forever <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">Companion</span> Today
        </h1>
        <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
          Connect with trusted shelters, loving foster families, and verified pet enthusiasts. Browse adoptions or explore curated marketplace essentials.
        </p>

        {/* Search Bar */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="relative flex items-center bg-white rounded-2xl shadow-lg shadow-orange-500/5 border border-gray-200/80 p-2 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-200 transition-all">
            <Search className="w-5 h-5 text-gray-400 ml-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by breed, pet name, location (e.g. 'Golden Retriever', 'Austin')..."
              className="w-full px-4 py-2.5 text-gray-800 placeholder-gray-400 focus:outline-none bg-transparent text-sm sm:text-base"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-gray-400 hover:text-gray-600 px-2 font-medium"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedSpecies === cat.species;
            return (
              <button
                key={cat.label}
                onClick={() => setSelectedSpecies(cat.species)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm ${
                  isSelected
                    ? 'bg-orange-500 text-white shadow-orange-500/20 scale-105'
                    : 'bg-white text-gray-700 hover:bg-orange-50 border border-gray-200/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-orange-500'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
