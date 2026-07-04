'use client';

import React from 'react';
import { EditorContent, Editor } from '@tiptap/react';
import { useAppSelector } from '@/store';

interface CenterCanvasProps {
  editor: Editor | null;
}

export default function CenterCanvas({ editor }: CenterCanvasProps) {
  const canvasWidth = useAppSelector((state) => state.editor.canvasWidth);
  const globalSettings = useAppSelector((state) => state.editor.globalSettings);

  // If in full preview mode (canvasWidth = 100%), we hide the dotted margins
  const isFullPreview = canvasWidth === '100%';

  return (
    <div 
      className="flex-1 overflow-y-auto bg-slate-100 p-8 flex justify-center transition-all duration-300 relative"
      style={{ backgroundColor: isFullPreview ? globalSettings.backgroundColor : '#f1f5f9' }}
    >
      {/* Visual Canvas Container representing the paper document */}
      <div
        id="tiptap-canvas-container"
        className={`bg-white shadow-xl transition-all duration-300 min-h-[700px] border border-slate-200/60 ${
          isFullPreview ? 'rounded-none border-none p-12' : 'rounded-2xl p-8'
        }`}
        style={{
          width: canvasWidth,
          maxWidth: '100%',
          backgroundColor: '#ffffff', // Document paper is always white
        }}
      >
        {/* Editor wrapper with custom padding */}
        <div className="prose max-w-none prose-slate h-full">
          {editor ? (
            <EditorContent editor={editor} className="h-full" />
          ) : (
            <div className="flex h-64 items-center justify-center text-slate-400">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2" />
                <span className="text-sm">Loading Tiptap Editor Canvas...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
