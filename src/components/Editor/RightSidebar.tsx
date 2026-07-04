'use client';

import React from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { 
  updateGlobalSettings, 
  updatePageProperties 
} from '@/store/editorSlice';
import { 
  Settings, 
  FileText, 
  Info, 
  Type, 
  PaintBucket,
} from 'lucide-react';

export default function RightSidebar() {
  const dispatch = useAppDispatch();
  const globalSettings = useAppSelector((state) => state.editor.globalSettings);
  const pageProps = useAppSelector((state) => state.editor.pageProperties);

  const fontOptions = ['Arial', 'Inter', 'Georgia', 'Courier New', 'Verdana'];

  return (
    <div className="flex h-full w-80 flex-col border-l border-slate-200 bg-white p-4 overflow-y-auto select-none space-y-6">
      
      {/* 1. Global Settings Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2">
          <Settings className="h-4 w-4 text-slate-400" />
          <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Global Settings
          </h5>
        </div>

        {/* Brand Guidelines link */}
        <div className="rounded-lg bg-blue-50/50 border border-blue-100 p-3">
          <div className="flex items-start gap-2">
            <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
            <div className="text-[11px] text-blue-800 leading-normal">
              <span className="font-semibold">Brand Guidelines</span>: Ensure you match GSI layout colors. 
              <a href="#" className="underline font-bold text-blue-600 block mt-1 hover:text-blue-700">
                Click here to view guidelines
              </a>
            </div>
          </div>
        </div>

        {/* Email Width */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 flex items-center justify-between mb-1.5">
            <span>Email Width (320 - 750)</span>
            <span className="font-semibold text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded text-[10px]">
              {globalSettings.emailWidth}px
            </span>
          </label>
          <input
            type="range"
            min="320"
            max="750"
            step="10"
            value={globalSettings.emailWidth}
            onChange={(e) => dispatch(updateGlobalSettings({ emailWidth: parseInt(e.target.value) }))}
            className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-[9px] text-slate-400 font-semibold mt-1">
            <span>Narrow (320px)</span>
            <span>Wide (750px)</span>
          </div>
        </div>

        {/* Background Color */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1.5 flex items-center gap-1">
            <PaintBucket className="h-3.5 w-3.5 text-slate-400" />
            Canvas Background Color
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={globalSettings.backgroundColor}
              onChange={(e) => dispatch(updateGlobalSettings({ backgroundColor: e.target.value }))}
              className="h-8 w-8 cursor-pointer rounded border border-slate-200 p-0"
            />
            <input
              type="text"
              value={globalSettings.backgroundColor}
              onChange={(e) => dispatch(updateGlobalSettings({ backgroundColor: e.target.value }))}
              className="flex-1 rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-mono outline-none focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Default Font */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1.5 flex items-center gap-1">
            <Type className="h-3.5 w-3.5 text-slate-400" />
            Default Font Family
          </label>
          <select
            value={globalSettings.defaultFont}
            onChange={(e) => dispatch(updateGlobalSettings({ defaultFont: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-blue-500 transition"
          >
            {fontOptions.map((font) => (
              <option key={font} value={font}>
                {font}
              </option>
            ))}
          </select>
        </div>

        {/* Base Font Size */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 flex items-center justify-between mb-1.5">
            <span>Base Font Size</span>
            <span className="font-semibold text-slate-800">{globalSettings.defaultFontSize}px</span>
          </label>
          <input
            type="range"
            min="12"
            max="24"
            value={globalSettings.defaultFontSize}
            onChange={(e) => dispatch(updateGlobalSettings({ defaultFontSize: parseInt(e.target.value) }))}
            className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Base Font Color */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1.5">
            Default Font Color
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={globalSettings.defaultFontColor}
              onChange={(e) => dispatch(updateGlobalSettings({ defaultFontColor: e.target.value }))}
              className="h-8 w-8 cursor-pointer rounded border border-slate-200 p-0"
            />
            <input
              type="text"
              value={globalSettings.defaultFontColor}
              onChange={(e) => dispatch(updateGlobalSettings({ defaultFontColor: e.target.value }))}
              className="flex-1 rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-mono outline-none focus:border-blue-500 transition"
            />
          </div>
        </div>
      </div>

      {/* 2. Page Properties Section */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2">
          <FileText className="h-4 w-4 text-slate-400" />
          <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Page Properties
          </h5>
        </div>

        {/* Title */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1.5">
            Document Title
          </label>
          <input
            type="text"
            value={pageProps.title}
            onChange={(e) => dispatch(updatePageProperties({ title: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Language */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1.5">
            Language Code
          </label>
          <input
            type="text"
            value={pageProps.language}
            onChange={(e) => dispatch(updatePageProperties({ language: e.target.value }))}
            placeholder="e.g. en, fr, es"
            className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 transition font-mono"
          />
        </div>

        {/* Brand Name */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1.5">
            Brand GUID
          </label>
          <input
            type="text"
            value={pageProps.brand}
            onChange={(e) => dispatch(updatePageProperties({ brand: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Brand Theme */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1.5">
            Theme Variant
          </label>
          <select
            value={pageProps.theme}
            onChange={(e) => dispatch(updatePageProperties({ theme: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-blue-500 transition"
          >
            <option value="Light">Light Corporate</option>
            <option value="Dark">Dark Premium</option>
            <option value="Experimental">Experimental Red</option>
          </select>
        </div>
      </div>
    </div>
  );
}
