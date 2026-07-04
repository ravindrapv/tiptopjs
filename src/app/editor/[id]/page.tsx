'use client';

import React, { use, useEffect } from 'react';
import { useEditor } from '@tiptap/react';
import { NodeSelection } from '@tiptap/pm/state';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { Table } from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import { TextStyle } from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import Placeholder from '@tiptap/extension-placeholder';
import Typography from '@tiptap/extension-typography';

import { useAppDispatch, useAppSelector } from '@/store';
import { 
  setActiveModuleId, 
  setSelectedNodeProperties 
} from '@/store/editorSlice';

import HeaderToolbar from '@/components/Editor/HeaderToolbar';
import LeftSidebar from '@/components/Editor/LeftSidebar';
import CenterCanvas from '@/components/Editor/CenterCanvas';
import RightSidebar from '@/components/Editor/RightSidebar';

import { ButtonExtension } from '@/tiptap/extensions/ButtonExtension';
import { DragDropHandler } from '@/tiptap/extensions/DragDropHandler';

// 1. Custom TextStyle Extension to support inline font size styling
const CustomTextStyle = TextStyle.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      fontSize: {
        default: null,
        parseHTML: (element) => (element as HTMLElement).style.fontSize || null,
        renderHTML: (attributes) => {
          if (!attributes.fontSize) return {};
          return { style: `font-size: ${attributes.fontSize}` };
        },
      },
    };
  },
});

// 2. Custom Image Extension to support customizable width and height inside the DOM
const CustomImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      width: {
        default: '100%',
        parseHTML: (element) => {
          const el = element as HTMLElement;
          return el.style.width || el.getAttribute('width') || '100%';
        },
        renderHTML: (attributes) => {
          if (!attributes.width) return {};
          return { 
            width: attributes.width,
            style: `width: ${attributes.width}; max-width: 100%; height: auto; border-radius: 8px; display: block;`
          };
        },
      },
      height: {
        default: 'auto',
        parseHTML: (element) => {
          const el = element as HTMLElement;
          return el.style.height || el.getAttribute('height') || 'auto';
        },
        renderHTML: (attributes) => {
          if (!attributes.height) return {};
          return { height: attributes.height };
        },
      },
    };
  },
});

export default function EditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const dispatch = useAppDispatch();

  // Retrieve the pre-saved module template HTML
  const moduleItem = useAppSelector((state) => 
    state.editor.modules.find((m) => m.id === id)
  );

  // Set the active module ID on mount
  useEffect(() => {
    dispatch(setActiveModuleId(id));
    return () => {
      dispatch(setActiveModuleId(null));
    };
  }, [id, dispatch]);

  // Initialize Tiptap Editor
  const editor = useEditor({
    content: moduleItem?.html || '',
    extensions: [
      StarterKit.configure({
        // history is enabled by default
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph', 'customButton'],
      }),
      Underline,
      Highlight,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-500 underline',
        },
      }),
      CustomImage.configure({
        inline: true,
        allowBase64: true,
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableCell,
      TableHeader,
      CustomTextStyle,
      Color,
      Placeholder.configure({
        placeholder: 'Start typing or drop layout columns or blocks from the format sidebar...',
      }),
      Typography,
      ButtonExtension,
      DragDropHandler,
    ],
    editorProps: {
      attributes: {
        class: 'max-w-none focus:outline-none min-h-[500px]',
      },
    },
    // Listen to selection shifts to update Left Sidebar PROPERTIES Tab
    onSelectionUpdate: ({ editor }) => {
      const { state } = editor;
      const { selection } = state;

      // Check if a block element like Button or Image is fully selected
      if (selection instanceof NodeSelection) {
        const node = selection.node;
        
        if (node.type.name === 'customButton') {
          dispatch(
            setSelectedNodeProperties({
              type: 'customButton',
              label: node.attrs.label,
              url: node.attrs.url,
              borderRadius: node.attrs.borderRadius,
              buttonColor: node.attrs.color,
              textColor: node.attrs.textColor,
              padding: node.attrs.padding,
            })
          );
          return;
        } else if (node.type.name === 'image') {
          dispatch(
            setSelectedNodeProperties({
              type: 'image',
              src: node.attrs.src,
              width: node.attrs.width || '100%',
              height: node.attrs.height || 'auto',
              alt: node.attrs.alt || '',
            })
          );
          return;
        }
      }

      // Check if normal paragraph or headings are active
      const isHeading = editor.isActive('heading');
      const isParagraph = editor.isActive('paragraph');

      if (isHeading || isParagraph) {
        const headingLevel = editor.getAttributes('heading').level;
        const type = isHeading ? `h${headingLevel}` : 'p';
        const textStyleAttrs = editor.getAttributes('textStyle');
        const alignment =
          editor.getAttributes('paragraph').textAlign ||
          editor.getAttributes('heading').textAlign ||
          'left';

        dispatch(
          setSelectedNodeProperties({
            type,
            fontSize: textStyleAttrs.fontSize || (isHeading ? '24px' : '16px'),
            color: textStyleAttrs.color || '#000000',
            alignment,
            bold: editor.isActive('bold'),
            italic: editor.isActive('italic'),
            underline: editor.isActive('underline'),
          })
        );
        return;
      }

      // Clear properties selection
      dispatch(setSelectedNodeProperties({ type: null }));
    },
  });

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-50">
      {/* 1. Header Toolbar */}
      <HeaderToolbar editor={editor} moduleId={id} />

      {/* 2. Step Progress Indicators Timeline (Inspired by Screenshot) */}
      <div className="flex items-center justify-center gap-6 md:gap-8 bg-white border-b border-slate-200 py-2.5 text-xs font-semibold text-slate-500 select-none shadow-sm z-10">
        <div className="flex items-center gap-1.5 text-emerald-600">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold">✓</span>
          Import Module(s)
        </div>
        <div className="h-px w-8 bg-slate-200 hidden sm:block" />
        <div className="flex items-center gap-1.5 text-emerald-600">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold">✓</span>
          Select Template
        </div>
        <div className="h-px w-8 bg-slate-200 hidden sm:block" />
        <div className="flex items-center gap-1.5 text-blue-600 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-100">
          <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-blue-600 text-white text-[9px] font-bold">3</span>
          Author Email
        </div>
        <div className="h-px w-8 bg-slate-200 hidden sm:block" />
        <div className="flex items-center gap-1.5 text-slate-400">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-[10px] font-bold">4</span>
          Generate RSD
        </div>
        <div className="h-px w-8 bg-slate-200 hidden sm:block" />
        <div className="flex items-center gap-1.5 text-slate-400">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-[10px] font-bold">5</span>
          Publish
        </div>
      </div>

      {/* 3. Resizable Panels / Workspace Layout */}
      <div className="flex flex-1 w-full overflow-hidden">
        {/* Left Side: Drag & Drop Formatting Panel */}
        <LeftSidebar editor={editor} />

        {/* Center: Interactive Paper Layout Canvas */}
        <CenterCanvas editor={editor} />

        {/* Right Side: Global Properties Panel */}
        <RightSidebar />
      </div>
    </div>
  );
}
