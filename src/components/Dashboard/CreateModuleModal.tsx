'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { useAppDispatch } from '@/store';
import { addModule } from '@/store/editorSlice';
import { X, FileText, Globe, Languages, Tag, Info } from 'lucide-react';

interface CreateModuleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormValues {
  name: string;
  brand: string;
  country: string;
  language: string;
  description: string;
}

export default function CreateModuleModal({ isOpen, onClose }: CreateModuleModalProps) {
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: '',
      brand: '',
      country: '',
      language: '',
      description: '',
    },
  });

  if (!isOpen) return null;

  const onSubmit = (data: FormValues) => {
    dispatch(addModule(data));
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm transition-all duration-300">
      <div 
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-100 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <PlusIcon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Create New Module</h3>
              <p className="text-xs text-slate-500">Initialize a new email or document template</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
              <FileText className="h-4 w-4 text-slate-400" />
              Module Name
            </label>
            <input
              type="text"
              placeholder="e.g. Autumn Product Announcement"
              className={`w-full rounded-xl border ${
                errors.name ? 'border-red-500 ring-red-100' : 'border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:ring-blue-100'
              } px-3.5 py-2.5 text-sm outline-none focus:ring-4 transition`}
              {...register('name', { required: 'Module name is required' })}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
                <Tag className="h-4 w-4 text-slate-400" />
                Brand
              </label>
              <input
                type="text"
                placeholder="e.g. Aura Bio"
                className={`w-full rounded-xl border ${
                  errors.brand ? 'border-red-500' : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                } px-3.5 py-2.5 text-sm outline-none focus:ring-4 transition`}
                {...register('brand', { required: 'Brand name is required' })}
              />
              {errors.brand && (
                <p className="mt-1 text-xs text-red-500">{errors.brand.message}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
                <Globe className="h-4 w-4 text-slate-400" />
                Country
              </label>
              <input
                type="text"
                placeholder="e.g. United States"
                className={`w-full rounded-xl border ${
                  errors.country ? 'border-red-500' : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                } px-3.5 py-2.5 text-sm outline-none focus:ring-4 transition`}
                {...register('country', { required: 'Country is required' })}
              />
              {errors.country && (
                <p className="mt-1 text-xs text-red-500">{errors.country.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
              <Languages className="h-4 w-4 text-slate-400" />
              Language
            </label>
            <input
              type="text"
              placeholder="e.g. English"
              className={`w-full rounded-xl border ${
                errors.language ? 'border-red-500' : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              } px-3.5 py-2.5 text-sm outline-none focus:ring-4 transition`}
              {...register('language', { required: 'Language is required' })}
            />
            {errors.language && (
              <p className="mt-1 text-xs text-red-500">{errors.language.message}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
              <Info className="h-4 w-4 text-slate-400" />
              Description
            </label>
            <textarea
              rows={3}
              placeholder="Provide a brief description of the email template purpose..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none hover:border-slate-300 focus:border-blue-500 focus:ring-blue-100 focus:ring-4 transition"
              {...register('description')}
            />
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:shadow-blue-500/30 transition"
            >
              Create Module
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function PlusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}
