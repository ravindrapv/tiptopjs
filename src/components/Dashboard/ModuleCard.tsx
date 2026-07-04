'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Module } from '@/store/editorSlice';
import { Edit2, User, Calendar, MapPin, Globe2, Sparkles } from 'lucide-react';

interface ModuleCardProps {
  module: Module;
}

export default function ModuleCard({ module }: ModuleCardProps) {
  const router = useRouter();

  // Determine badge colors based on status
  const getStatusColor = (status: Module['status']) => {
    switch (status) {
      case 'Draft':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Approved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Published':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  // Render a mini visual mock of the email layout based on the module contents
  const renderMiniPreview = () => {
    if (module.id === '1') {
      // Product Launch
      return (
        <div className="flex h-full w-full flex-col justify-between p-4 bg-slate-50">
          <div className="mx-auto w-12 h-2 rounded bg-blue-600 mb-2" />
          <div className="space-y-1">
            <div className="w-full h-1.5 rounded bg-slate-200" />
            <div className="w-3/4 h-1.5 rounded bg-slate-200 mx-auto" />
          </div>
          <div className="grid grid-cols-2 gap-2 my-2">
            <div className="h-10 rounded bg-slate-200 flex flex-col justify-end p-1">
              <div className="w-1/2 h-1 rounded bg-slate-300" />
            </div>
            <div className="h-10 rounded bg-slate-200 flex flex-col justify-end p-1">
              <div className="w-1/2 h-1 rounded bg-slate-300" />
            </div>
          </div>
          <div className="mx-auto w-16 h-4 rounded bg-blue-500" />
        </div>
      );
    } else if (module.id === '2') {
      // Biktarvy Guide
      return (
        <div className="flex h-full w-full flex-col justify-between p-4 bg-white border border-slate-100">
          <div className="w-full space-y-1">
            <div className="w-2/3 h-3 rounded bg-slate-800" />
            <div className="w-1/2 h-2 rounded bg-slate-800" />
          </div>
          <div className="grid grid-cols-5 gap-1.5 my-2">
            <div className="col-span-3 grid grid-cols-3 grid-rows-3 gap-1 border border-slate-200 p-1">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="bg-slate-100 h-1.5 rounded-sm" />
              ))}
            </div>
            <div className="col-span-2 border border-red-200 flex items-center justify-center p-1 rounded">
              <div className="w-4 h-4 rounded-full bg-red-100 border border-red-400" />
            </div>
          </div>
          <div className="w-full space-y-1">
            <div className="w-8 h-2 rounded bg-red-400" />
            <div className="w-full h-1 rounded bg-slate-200" />
            <div className="w-full h-1 rounded bg-slate-200" />
          </div>
        </div>
      );
    } else if (module.id === '3') {
      // Promo Specials
      return (
        <div className="flex h-full w-full flex-col justify-between p-4 bg-slate-900">
          <div className="mx-auto w-16 h-3 rounded bg-amber-500" />
          <div className="w-full bg-slate-800 border border-slate-700 p-2 my-2 rounded text-center space-y-1">
            <div className="w-2/3 h-1.5 rounded bg-slate-200 mx-auto" />
            <div className="w-12 h-3 rounded bg-amber-500 mx-auto" />
          </div>
          <div className="grid grid-cols-3 gap-1 mb-2">
            <div className="h-6 rounded bg-slate-800" />
            <div className="h-6 rounded bg-slate-800" />
            <div className="h-6 rounded bg-slate-800" />
          </div>
        </div>
      );
    }

    // Default template layout placeholder
    return (
      <div className="flex h-full w-full flex-col justify-between p-4 bg-slate-50">
        <div className="w-full h-2 rounded bg-slate-300" />
        <div className="w-full space-y-1 my-3">
          <div className="w-full h-1 bg-slate-200 rounded" />
          <div className="w-full h-1 bg-slate-200 rounded" />
          <div className="w-5/6 h-1 bg-slate-200 rounded" />
        </div>
        <div className="w-12 h-4 bg-blue-500 rounded mx-auto" />
      </div>
    );
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-200">
      {/* Thumbnail Preview Area */}
      <div className="relative aspect-[1.6/1] w-full overflow-hidden border-b border-slate-100 bg-slate-50 group-hover:opacity-95 transition">
        {renderMiniPreview()}
        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold shadow-sm ${getStatusColor(module.status)}`}>
            {module.status}
          </span>
        </div>
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200 px-2 py-0.5 text-[10px] font-medium text-slate-600 shadow-sm">
            <Sparkles className="h-2.5 w-2.5 text-blue-500" />
            {module.brand}
          </span>
        </div>
      </div>

      {/* Info Body */}
      <div className="flex flex-1 flex-col p-5">
        <h4 className="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition line-clamp-1">
          {module.name}
        </h4>
        <p className="mt-1 text-xs text-slate-500 line-clamp-2 min-h-[2rem]">
          {module.description}
        </p>

        {/* Badges row */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-50 pt-3">
          <span className="inline-flex items-center gap-1 rounded bg-slate-50 border border-slate-100 px-2 py-0.5 text-[11px] text-slate-500">
            <MapPin className="h-3 w-3 text-slate-400" />
            {module.country}
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-slate-50 border border-slate-100 px-2 py-0.5 text-[11px] text-slate-500">
            <Globe2 className="h-3 w-3 text-slate-400" />
            {module.language}
          </span>
        </div>

        {/* Footer row */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex flex-col gap-1 text-[11px] text-slate-500">
            <span className="flex items-center gap-1 font-medium text-slate-700">
              <User className="h-3.5 w-3.5 text-slate-400" />
              {module.createdBy}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              {module.createdDate}
            </span>
          </div>

          <button
            onClick={() => router.push(`/editor/${module.id}`)}
            className="flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20 text-white px-3.5 py-2 text-xs font-semibold transition-all duration-200"
          >
            <Edit2 className="h-3.5 w-3.5" />
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
