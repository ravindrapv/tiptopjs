'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Editor } from '@tiptap/react';
import { useAppDispatch, useAppSelector } from '@/store';
import { 
  updatePageProperties, 
  setCanvasWidth, 
  updateModuleContent 
} from '@/store/editorSlice';
import { exportPdf } from '@/utils/exportPdf';
import { exportWord } from '@/utils/exportWord';
import { generateHtml } from '@/utils/generateHtml';
import { 
  Home, 
  CloudLightning, 
  Undo2, 
  Redo2, 
  Monitor, 
  Smartphone, 
  Tablet, 
  Eye, 
  Download, 
  FileText, 
  FileCode, 
  CheckCircle,
} from 'lucide-react';

interface HeaderToolbarProps {
  editor: Editor | null;
  moduleId: string;
}

export default function HeaderToolbar({ editor, moduleId }: HeaderToolbarProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  
  const pageProps = useAppSelector((state) => state.editor.pageProperties);
  const globalSettings = useAppSelector((state) => state.editor.globalSettings);
  const canvasWidth = useAppSelector((state) => state.editor.canvasWidth);
  const activeModule = useAppSelector((state) => 
    state.editor.modules.find(m => m.id === moduleId)
  );

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(updatePageProperties({ title: e.target.value }));
  };

  const handleSave = () => {
    if (!editor) return;
    const html = editor.getHTML();
    dispatch(updateModuleContent({ id: moduleId, html }));
    
    // Display a dynamic floating toast message
    alert('Changes saved successfully to local state!');
  };

  const handleExportHtml = () => {
    if (!editor) return;
    const editorHtml = editor.getHTML();
    const finalHtml = generateHtml(editorHtml, globalSettings, pageProps);
    
    const blob = new Blob([finalHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pageProps.title || 'template'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPdf = async () => {
    if (!editor) return;
    await exportPdf('tiptap-canvas-container', pageProps.title || 'template');
  };

  const handleExportWord = async () => {
    if (!editor) return;
    const html = editor.getHTML();
    await exportWord(html, pageProps.title || 'template');
  };

  const handlePublish = () => {
    alert('Dummy action: Template published to CDN distribution point.');
  };

  return (
    <div className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm select-none">
      {/* Left side: Back Home & Title Input */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.push('/')}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition"
          title="Back to Dashboard"
        >
          <Home className="h-4.5 w-4.5" />
        </button>
        <div className="h-5 w-px bg-slate-200" />
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
            {activeModule?.brand || 'Brand'}
          </span>
          <input
            type="text"
            value={pageProps.title}
            onChange={handleTitleChange}
            className="bg-transparent text-sm font-semibold text-slate-800 outline-none w-44 hover:bg-slate-200/50 focus:bg-white focus:border-slate-300 rounded px-1 transition"
          />
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 text-xs font-semibold border border-blue-200 transition"
        >
          <CloudLightning className="h-4 w-4 animate-pulse" />
          Save changes
        </button>
      </div>

      {/* Center: Viewports & Undo/Redo */}
      <div className="flex items-center gap-4">
        {/* Undo/Redo */}
        <div className="flex items-center rounded-lg border border-slate-200 p-0.5 bg-slate-50/50">
          <button
            onClick={() => editor?.commands.undo()}
            disabled={!editor?.can().undo()}
            className="p-1.5 rounded text-slate-500 hover:bg-white disabled:opacity-30 disabled:hover:bg-transparent transition"
            title="Undo"
          >
            <Undo2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => editor?.commands.redo()}
            disabled={!editor?.can().redo()}
            className="p-1.5 rounded text-slate-500 hover:bg-white disabled:opacity-30 disabled:hover:bg-transparent transition"
            title="Redo"
          >
            <Redo2 className="h-4 w-4" />
          </button>
        </div>

        <div className="h-4 w-px bg-slate-200" />

        {/* Viewport Widths */}
        <div className="flex items-center rounded-lg border border-slate-200 p-0.5 bg-slate-50/50">
          <button
            onClick={() => dispatch(setCanvasWidth(`${globalSettings.emailWidth}px`))}
            className={`p-1.5 rounded transition ${
              canvasWidth === `${globalSettings.emailWidth}px`
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-500 hover:bg-white'
            }`}
            title="Desktop View"
          >
            <Monitor className="h-4 w-4" />
          </button>
          <button
            onClick={() => dispatch(setCanvasWidth('768px'))}
            className={`p-1.5 rounded transition ${
              canvasWidth === '768px'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-500 hover:bg-white'
            }`}
            title="Tablet View"
          >
            <Tablet className="h-4 w-4" />
          </button>
          <button
            onClick={() => dispatch(setCanvasWidth('375px'))}
            className={`p-1.5 rounded transition ${
              canvasWidth === '375px'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-500 hover:bg-white'
            }`}
            title="Mobile View"
          >
            <Smartphone className="h-4 w-4" />
          </button>
          <button
            onClick={() => dispatch(setCanvasWidth('100%'))}
            className={`p-1.5 rounded transition ${
              canvasWidth === '100%'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-500 hover:bg-white'
            }`}
            title="Preview Mode (Fluid)"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Right side: Exports & Actions */}
      <div className="flex items-center gap-2">
        {/* Export Dropdown Group */}
        <div className="flex items-center rounded-lg border border-slate-200 p-0.5 bg-slate-50/50">
          <button
            onClick={handleExportHtml}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded text-[11px] font-semibold text-slate-600 hover:bg-white transition"
            title="Export HTML"
          >
            <FileCode className="h-3.5 w-3.5 text-orange-500" />
            HTML
          </button>
          <button
            onClick={handleExportPdf}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded text-[11px] font-semibold text-slate-600 hover:bg-white transition"
            title="Export PDF"
          >
            <FileText className="h-3.5 w-3.5 text-red-500" />
            PDF
          </button>
          <button
            onClick={handleExportWord}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded text-[11px] font-semibold text-slate-600 hover:bg-white transition"
            title="Export Word"
          >
            <Download className="h-3.5 w-3.5 text-blue-500" />
            Word
          </button>
        </div>

        <button
          onClick={handlePublish}
          className="flex items-center gap-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 text-xs font-semibold shadow-sm transition"
        >
          <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
          Publish
        </button>
      </div>
    </div>
  );
}
