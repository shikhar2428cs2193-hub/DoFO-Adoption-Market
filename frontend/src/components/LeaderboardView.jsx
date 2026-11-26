'use client';

import React, { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { Trophy, Crown, Sparkles, ChevronLeft, ChevronRight, Award } from 'lucide-react';

export default function LeaderboardView() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 8,
    total: 0,
    totalPages: 1,
  });
  const [filter, setFilter] = useState('all'); // 'all' or 'premium'

  const fetchLeaderboard = async (page = 1, selectedFilter = filter) => {
    setLoading(true);
    try {
      const res = await api.getLeaderboard(page, 8, selectedFilter);
      if (res.success) {
        setUsers(res.data);
        if (res.meta?.pagination) {
          setPagination(res.meta.pagination);
        }
      }
    } catch (err) {
      console.error('Error fetching leaderboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard(1, filter);
  }, [filter]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchLeaderboard(newPage);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Banner */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-3 shadow-sm">
          <Trophy className="w-4 h-4 text-amber-600" />
          <span>DoFo Community Champions</span>
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Premium Champions & Leaderboard
        </h2>
        <p className="text-sm text-gray-500 max-w-xl mx-auto mt-2">
          Recognizing the most dedicated animal rescuers, fosters, donors, and verified premium pet parents making a difference every day.
        </p>

        {/* Filter Pills */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              filter === 'all'
                ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            All Contributors
          </button>
          <button
            onClick={() => setFilter('premium')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              filter === 'premium'
                ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            VIP Premium Only
          </button>
        </div>
      </div>

      {/* Leaderboard Table / Cards */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-gray-400">
            <span className="animate-spin rounded-full h-8 w-8 border-4 border-amber-500 border-t-transparent mb-3" />
            <p className="text-sm font-medium">Loading champions ranking...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="py-20 text-center text-gray-400">
            <Award className="w-12 h-12 mx-auto text-gray-300 mb-2" />
            <p className="font-semibold text-gray-700">No champions in this category yet</p>
            <p className="text-xs text-gray-500 mt-1">Start adopting or posting listings to earn points!</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {users.map((u) => {
              const rank = u.rank;
              const isTop3 = rank <= 3;
              return (
                <div
                  key={u._id}
                  className={`flex items-center justify-between p-4 sm:p-5 transition-colors hover:bg-amber-50/40 ${
                    rank === 1 ? 'bg-amber-50/70' : rank === 2 ? 'bg-orange-50/40' : rank === 3 ? 'bg-amber-50/20' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    {/* Rank Badge */}
                    <div className="w-8 sm:w-10 text-center font-black text-sm sm:text-base">
                      {rank === 1 ? (
                        <span className="text-2xl">🥇</span>
                      ) : rank === 2 ? (
                        <span className="text-2xl">🥈</span>
                      ) : rank === 3 ? (
                        <span className="text-2xl">🥉</span>
                      ) : (
                        <span className="text-gray-400">#{rank}</span>
                      )}
                    </div>

                    {/* Avatar */}
                    <div className="relative">
                      <img
                        src={u.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                        alt={u.displayName}
                        className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shadow-sm"
                      />
                      {u.isPremium && (
                        <div className="absolute -top-1 -right-1 bg-amber-500 text-white p-0.5 rounded-full shadow">
                          <Crown className="w-3 h-3" />
                        </div>
                      )}
                    </div>

                    {/* User info */}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900 text-sm sm:text-base">
                          {u.displayName || 'Pet Parent'}
                        </span>
                        {u.isPremium && (
                          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                            <Sparkles className="w-2.5 h-2.5" /> VIP Champion
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {u.badge || 'Community Member'} • {u.location?.city ? `${u.location.city}, ${u.location.state || ''}` : 'Verified Member'}
                      </p>
                    </div>
                  </div>

                  {/* Points Counter */}
                  <div className="text-right">
                    <span className="text-base sm:text-xl font-black text-amber-600">
                      {u.points || 0}
                    </span>
                    <span className="text-xs block text-gray-400 font-medium">points</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination Bar */}
        <div className="p-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between text-xs sm:text-sm text-gray-600">
          <span>
            Showing page <b>{pagination.page}</b> of <b>{pagination.totalPages || 1}</b> (Total {pagination.total} champions)
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
              className="p-1.5 rounded-lg border border-gray-300 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-semibold px-2">{pagination.page}</span>
            <button
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
              className="p-1.5 rounded-lg border border-gray-300 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
