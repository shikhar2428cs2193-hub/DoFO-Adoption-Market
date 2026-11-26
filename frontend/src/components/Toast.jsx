'use client';

import React from 'react';
import { useStore } from '../store/useStore';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

export default function Toast() {
  const { toast, hideToast } = useStore();

  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl bg-white border border-gray-100 max-w-sm">
      {isError ? (
        <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
      ) : (
        <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
      )}
      <span className="text-xs font-semibold text-gray-800 flex-1">
        {toast.message}
      </span>
      <button
        onClick={hideToast}
        className="text-gray-400 hover:text-gray-600 p-1"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
