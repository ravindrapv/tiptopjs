'use client';

import React, { useState } from 'react';
import { useAppSelector } from '@/store';
import ModuleCard from '@/components/Dashboard/ModuleCard';
import CreateModuleModal from '@/components/Dashboard/CreateModuleModal';
import { Plus, Search, Filter, Sparkles, BookOpen, Layers } from 'lucide-react';

export default function Dashboard() {
  const modules = useAppSelector((state) => state.editor.modules);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Filter modules based on search query and status filter
  const filteredModules = modules.filter((mod) => {
    const matchesSearch =
      mod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mod.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mod.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || mod.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Top Banner / Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-md shadow-blue-500/20">
              <Layers className="h-5.5 w-5.5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
                TipTop<span className="text-blue-600 font-medium text-sm px-1.5 py-0.5 rounded-md bg-blue-50 border border-blue-100">Composer</span>
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsCreateOpen(true)}
              className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:shadow-blue-500/30 transition-all duration-200"
            >
              <Plus className="h-4.5 w-4.5" />
              Create Module
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Hero */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-6 md:p-8 text-white shadow-xl overflow-hidden mb-8">
          <div className="absolute right-0 top-0 h-40 w-40 translate-x-10 -translate-y-10 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute left-1/3 bottom-0 h-32 w-32 translate-y-10 rounded-full bg-indigo-500/10 blur-2xl" />
          
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 border border-blue-500/30 px-3 py-1 text-xs font-semibold text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              Tiptop.js Editor POC
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl text-white">
              Document & Email Authoring
            </h2>
            <p className="mt-2 text-sm md:text-base text-slate-300 leading-relaxed">
              Verify if Tiptap.js can replace GrapesJS. This interactive POC evaluates drag-and-drop elements, template builders, custom button components, and client-side exports.
            </p>
          </div>
        </div>

        {/* Filters and Search toolbar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white rounded-2xl border border-slate-200/80 p-4 mb-8 shadow-sm">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search modules, brands, description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm outline-none hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
            />
          </div>

          {/* Filter badges */}
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-2 uppercase tracking-wider">
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              Status
            </div>
            {['All', 'Draft', 'Approved', 'Published'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition ${
                  statusFilter === status
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/10'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Modules Grid */}
        {filteredModules.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredModules.map((mod) => (
              <ModuleCard key={mod.id} module={mod} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-400 mb-4 border border-slate-200">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">No modules found</h3>
            <p className="mt-1 text-sm text-slate-500 max-w-sm">
              We couldn&apos;t find any templates matching your search criteria. Try modifying your filters or create a new module.
            </p>
            <button
              onClick={() => setIsCreateOpen(true)}
              className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:shadow-blue-500/30 transition"
            >
              <Plus className="h-4.5 w-4.5" />
              Create Module
            </button>
          </div>
        )}
      </main>

      {/* Modal dialog */}
      <CreateModuleModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </div>
  );
}
