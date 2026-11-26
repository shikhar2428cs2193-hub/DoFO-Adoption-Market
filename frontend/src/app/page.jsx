'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { api } from '../lib/api';
import Hero from '../components/Hero';
import PetCard from '../components/PetCard';
import LeaderboardView from '../components/LeaderboardView';
import { Heart, ShoppingBag, Sparkles, Filter, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

// Fallback seed pets if backend connection is initially waiting
const fallbackPets = [
  {
    _id: 'sample_1',
    title: 'Loving Golden Retriever looking for a family',
    name: 'Milo',
    type: 'adoption',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: { value: 2, unit: 'years' },
    gender: 'Male',
    size: 'Large',
    price: 0,
    description: 'Milo is an affectionate, energetic, and house-trained Golden Retriever. He loves fetch, gentle walks, and cuddling with kids. Fully vaccinated and microchipped.',
    images: ['https://images.unsplash.com/photo-1552053831-71594a27632d?w=800'],
    location: { city: 'Austin', state: 'TX' },
    status: 'available',
    health: { vaccinated: true, neutered: true },
    featured: true,
  },
  {
    _id: 'sample_2',
    title: 'Calm & Sweet Siamese Companion',
    name: 'Luna',
    type: 'adoption',
    species: 'Cat',
    breed: 'Siamese',
    age: { value: 1, unit: 'years' },
    gender: 'Female',
    size: 'Small',
    price: 0,
    description: 'Luna is a vocal and charming Siamese beauty who loves sunbathing and purring loudly in your lap. Great for quiet apartments.',
    images: ['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800'],
    location: { city: 'Seattle', state: 'WA' },
    status: 'available',
    health: { vaccinated: true, neutered: true },
    featured: true,
  },
  {
    _id: 'sample_3',
    title: 'Playful French Bulldog Pup',
    name: 'Rocky',
    type: 'marketplace',
    species: 'Dog',
    breed: 'French Bulldog',
    age: { value: 4, unit: 'months' },
    gender: 'Male',
    size: 'Small',
    price: 450,
    description: 'Purebred French Bulldog puppy from certified ethical breeding line. Health certified, first rounds of shots completed.',
    images: ['https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800'],
    location: { city: 'San Francisco', state: 'CA' },
    status: 'available',
    health: { vaccinated: true, neutered: false },
    featured: true,
  },
  {
    _id: 'sample_4',
    title: 'Gentle Lop-Eared Bunny',
    name: 'Clover',
    type: 'adoption',
    species: 'Rabbit',
    breed: 'Holland Lop',
    age: { value: 8, unit: 'months' },
    gender: 'Female',
    size: 'Small',
    price: 0,
    description: 'Clover is a sweet, litter-box trained lop bunny. Comes with initial hay supply and pen. Looking for an indoor home.',
    images: ['https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800'],
    location: { city: 'Denver', state: 'CO' },
    status: 'available',
    health: { vaccinated: true, neutered: true },
  },
  {
    _id: 'sample_5',
    title: 'Colorful Singing Canary Pair',
    name: 'Sunny & Pip',
    type: 'marketplace',
    species: 'Bird',
    breed: 'Yellow Canary',
    age: { value: 1, unit: 'years' },
    gender: 'Male',
    size: 'Small',
    price: 85,
    description: 'Bonded pair of healthy, singing canaries. Comes with spacious flight cage and organic birdseed mix.',
    images: ['https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800'],
    location: { city: 'Chicago', state: 'IL' },
    status: 'available',
    health: { vaccinated: true, neutered: false },
  },
  {
    _id: 'sample_6',
    title: 'Fluffy Maine Coon Kitten',
    name: 'Oliver',
    type: 'marketplace',
    species: 'Cat',
    breed: 'Maine Coon',
    age: { value: 5, unit: 'months' },
    gender: 'Male',
    size: 'Medium',
    price: 350,
    description: 'Gorgeous silver-tabby Maine Coon kitten with huge paws and friendly personality. Microchipped and very playful.',
    images: ['https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800'],
    location: { city: 'Austin', state: 'TX' },
    status: 'available',
    health: { vaccinated: true, neutered: true },
    featured: true,
  },
];

export default function HomePage() {
  const {
    activeTab,
    setActiveTab,
    selectedSpecies,
    searchQuery,
  } = useStore();

  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const fetchPets = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append('page', page);
      params.append('limit', '12');

      if (activeTab === 'adoption') {
        params.append('type', 'adoption');
      } else if (activeTab === 'marketplace') {
        params.append('type', 'marketplace');
      }

      if (selectedSpecies && selectedSpecies !== 'All') {
        params.append('species', selectedSpecies);
      }

      if (searchQuery) {
        params.append('search', searchQuery);
      }

      const res = await api.getPets(params.toString());
      if (res && res.success && res.data && res.data.length > 0) {
        setPets(res.data);
        if (res.meta?.pagination) {
          setCurrentPage(res.meta.pagination.page);
          setTotalPages(res.meta.pagination.totalPages);
          setTotalCount(res.meta.pagination.total);
        }
      } else {
        // Filter fallback pets locally if backend has not yet seeded
        let filtered = fallbackPets;
        if (activeTab === 'adoption') {
          filtered = filtered.filter((p) => p.type === 'adoption');
        } else if (activeTab === 'marketplace') {
          filtered = filtered.filter((p) => p.type === 'marketplace');
        }
        if (selectedSpecies && selectedSpecies !== 'All') {
          filtered = filtered.filter((p) => p.species === selectedSpecies);
        }
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.breed?.toLowerCase().includes(q) ||
              p.location?.city?.toLowerCase().includes(q)
          );
        }
        setPets(filtered);
        setTotalPages(1);
        setTotalCount(filtered.length);
      }
    } catch (err) {
      console.warn('Error fetching pets, using fallback:', err);
      setPets(fallbackPets);
      setTotalPages(1);
      setTotalCount(fallbackPets.length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab !== 'leaderboard') {
      fetchPets(1);
    }
  }, [activeTab, selectedSpecies, searchQuery]);

  return (
    <div>
      <Hero />

      {activeTab === 'leaderboard' ? (
        <LeaderboardView />
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Section Subheader */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
                {activeTab === 'adoption' ? (
                  <>
                    <Heart className="w-6 h-6 text-emerald-500 fill-emerald-500" />
                    <span>Adoption Gallery</span>
                  </>
                ) : activeTab === 'marketplace' ? (
                  <>
                    <ShoppingBag className="w-6 h-6 text-blue-500" />
                    <span>Pet Marketplace</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-6 h-6 text-orange-500" />
                    <span>Browse All Companions</span>
                  </>
                )}
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Showing {pets.length} {pets.length === 1 ? 'listing' : 'listings'}
                {selectedSpecies !== 'All' ? ` for ${selectedSpecies}s` : ''}
              </p>
            </div>

            {/* View Mode Toggle Pill */}
            <div className="flex items-center gap-1.5 p-1 bg-white rounded-2xl border border-gray-200/80 shadow-sm self-start sm:self-auto">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'all'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab('adoption')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'adoption'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Heart className="w-3 h-3 fill-current" />
                Adoption
              </button>
              <button
                onClick={() => setActiveTab('marketplace')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'marketplace'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <ShoppingBag className="w-3 h-3" />
                Market
              </button>
            </div>
          </div>

          {/* Pet Cards Grid */}
          {loading ? (
            <div className="py-24 flex flex-col items-center justify-center text-gray-400">
              <span className="animate-spin rounded-full h-8 w-8 border-4 border-orange-500 border-t-transparent mb-3" />
              <p className="text-sm font-medium">Fetching lovely companions...</p>
            </div>
          ) : pets.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-gray-200 p-8 max-w-md mx-auto">
              <span className="text-4xl">🐾</span>
              <h3 className="font-bold text-gray-900 text-lg mt-3">No companions found</h3>
              <p className="text-xs text-gray-500 mt-1">
                Try selecting another species category or clearing your search keywords.
              </p>
              <button
                onClick={() => {
                  fetchPets(1);
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-orange-100 text-orange-700 text-xs font-bold hover:bg-orange-200 transition-colors"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {pets.map((pet) => (
                <PetCard key={pet._id} pet={pet} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-3">
              <button
                onClick={() => fetchPets(currentPage - 1)}
                disabled={currentPage <= 1}
                className="p-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold text-gray-600 px-3">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => fetchPets(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="p-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
