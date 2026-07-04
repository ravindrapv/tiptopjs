'use client';

import React, { useState } from 'react';
import { Editor } from '@tiptap/react';
import { useAppSelector } from '@/store';
import { 
  Layout, 
  Sparkles, 
  Type, 
  Image as ImageIcon, 
  Minus, 
  Play, 
  Table as TableIcon, 
  Sliders, 
  Paintbrush, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  AlignJustify, 
  Bold, 
  Italic, 
  Underline as UnderlineIcon,
  Maximize2
} from 'lucide-react';

interface LeftSidebarProps {
  editor: Editor | null;
}

export default function LeftSidebar({ editor }: LeftSidebarProps) {
  const [activeTab, setActiveTab] = useState<'format' | 'content'>('format');
  const selectedProps = useAppSelector((state) => state.editor.selectedNodeProperties);

  // Layout Templates
  const layouts = [
    {
      name: '1 Column',
      icon: '█',
      html: `
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
          <tr>
            <td style="padding: 16px; border: 1px dashed #cbd5e1; vertical-align: top;">
              <p>Full width column. Replace or add elements here.</p>
            </td>
          </tr>
        </table>
      `
    },
    {
      name: '2 Columns',
      icon: '█ █',
      html: `
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
          <tr>
            <td style="width: 50%; padding: 16px; border: 1px dashed #cbd5e1; vertical-align: top;">
              <p>Left Column content</p>
            </td>
            <td style="width: 50%; padding: 16px; border: 1px dashed #cbd5e1; vertical-align: top;">
              <p>Right Column content</p>
            </td>
          </tr>
        </table>
      `
    },
    {
      name: '3 Columns',
      icon: '█ █ █',
      html: `
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
          <tr>
            <td style="width: 33.33%; padding: 12px; border: 1px dashed #cbd5e1; vertical-align: top;">
              <p>Left</p>
            </td>
            <td style="width: 33.33%; padding: 12px; border: 1px dashed #cbd5e1; vertical-align: top;">
              <p>Center</p>
            </td>
            <td style="width: 33.33%; padding: 12px; border: 1px dashed #cbd5e1; vertical-align: top;">
              <p>Right</p>
            </td>
          </tr>
        </table>
      `
    },
    {
      name: '4 Columns',
      icon: '█ █ █ █',
      html: `
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
          <tr>
            <td style="width: 25%; padding: 10px; border: 1px dashed #cbd5e1; vertical-align: top;"><p>Col 1</p></td>
            <td style="width: 25%; padding: 10px; border: 1px dashed #cbd5e1; vertical-align: top;"><p>Col 2</p></td>
            <td style="width: 25%; padding: 10px; border: 1px dashed #cbd5e1; vertical-align: top;"><p>Col 3</p></td>
            <td style="width: 25%; padding: 10px; border: 1px dashed #cbd5e1; vertical-align: top;"><p>Col 4</p></td>
          </tr>
        </table>
      `
    }
  ];

  // Static Blocks templates
  const staticBlocks = [
    {
      name: 'Hero Banner',
      description: 'Centered title banner',
      html: `
        <div style="background-color: #f1f5f9; padding: 40px 24px; border-radius: 12px; text-align: center; margin: 16px 0;">
          <h1 style="font-size: 28px; font-weight: 800; color: #1e3a8a; margin-bottom: 12px;">Pour aujourd'hui, demain et pour l'avenir</h1>
          <p style="font-size: 15px; color: #475569; margin-bottom: 24px; line-height: 1.6;">Our values guide our progress and keep us connected to patients worldwide.</p>
          <a data-type="custom-button" href="#" style="display: inline-block; background-color: #2563eb; color: #ffffff; border-radius: 6px; padding: 10px 20px; text-decoration: none; font-weight: bold;">View Details</a>
        </div>
      `
    },
    {
      name: 'Image Left Text Right',
      description: 'Split section with image left',
      html: `
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr>
            <td style="width: 40%; padding: 12px; vertical-align: middle;">
              <img src="https://images.unsplash.com/photo-1542744094-3a31f103e35f?w=350&auto=format&fit=crop&q=60" alt="Team Work" style="width: 100%; border-radius: 8px; display: block;" />
            </td>
            <td style="width: 60%; padding: 12px; vertical-align: middle;">
              <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 8px;">Un allié de confiance</h2>
              <p style="font-size: 14px; color: #475569; line-height: 1.6; margin: 0;">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.</p>
            </td>
          </tr>
        </table>
      `
    },
    {
      name: 'Text Left Image Right',
      description: 'Split section with image right',
      html: `
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr>
            <td style="width: 60%; padding: 12px; vertical-align: middle;">
              <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 8px;">Authoritative Analytics</h2>
              <p style="font-size: 14px; color: #475569; line-height: 1.6; margin: 0;">Get customized insights delivered directly to your inbox. High-fidelity layouts render flawlessly across devices.</p>
            </td>
            <td style="width: 40%; padding: 12px; vertical-align: middle;">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=350&auto=format&fit=crop&q=60" alt="Data Chart" style="width: 100%; border-radius: 8px; display: block;" />
            </td>
          </tr>
        </table>
      `
    },
    {
      name: 'Two Column Text',
      description: 'Clean split text columns',
      html: `
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr>
            <td style="width: 50%; padding: 12px; vertical-align: top;">
              <h3 style="font-size: 16px; font-weight: bold; color: #1e3a8a; margin-bottom: 6px;">Continuous Care</h3>
              <p style="font-size: 13px; color: #475569; line-height: 1.5; margin: 0;">Monitor health parameters and treatments. Easy sharing of patient reports.</p>
            </td>
            <td style="width: 50%; padding: 12px; vertical-align: top;">
              <h3 style="font-size: 16px; font-weight: bold; color: #1e3a8a; margin-bottom: 6px;">Daily Insights</h3>
              <p style="font-size: 13px; color: #475569; line-height: 1.5; margin: 0;">Access scientific databases and patient guides optimized for quick reading.</p>
            </td>
          </tr>
        </table>
      `
    },
    {
      name: 'Footer block',
      description: 'Standard document footer',
      html: `
        <div style="padding: 24px 12px; text-align: center; border-top: 1px solid #e2e8f0; margin-top: 24px;">
          <p style="font-size: 12px; color: #94a3b8; margin: 0 0 6px 0;">© 2026 GSI Inc. France. All rights reserved.</p>
          <p style="font-size: 11px; color: #94a3b8; margin: 0;">
            <a href="#" style="color: #3b82f6; text-decoration: underline; margin: 0 6px;">Privacy Policy</a> | 
            <a href="#" style="color: #3b82f6; text-decoration: underline; margin: 0 6px;">Unsubscribe</a>
          </p>
        </div>
      `
    },
    {
      name: 'CTA Banner',
      description: 'Full width CTA block',
      html: `
        <div style="background-color: #2563eb; color: #ffffff; padding: 32px 24px; border-radius: 12px; text-align: center; margin: 16px 0;">
          <h2 style="font-size: 22px; font-weight: bold; margin-bottom: 8px; color: #ffffff;">Join the Patient Support Program</h2>
          <p style="font-size: 14px; margin-bottom: 20px; color: #bfdbfe;">Sign up to get access to guidelines, medical articles, and support resources.</p>
          <a data-type="custom-button" href="#" style="display: inline-block; background-color: #ffffff; color: #2563eb; border-radius: 6px; padding: 10px 20px; text-decoration: none; font-weight: bold;">Enroll Online</a>
        </div>
      `
    }
  ];

  // Base Elements
  const elements = [
    { name: 'Heading', icon: Type, html: '<h2>New Heading Section</h2>' },
    { name: 'Text', icon: Type, html: '<p>Edit this body copy paragraph with your custom message.</p>' },
    { name: 'Image', icon: ImageIcon, html: '<img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&auto=format&fit=crop&q=60" alt="Illustration" style="width: 100%; border-radius: 6px;" />' },
    { name: 'Divider', icon: Minus, html: '<hr />' },
    { name: 'Spacer', icon: Maximize2, html: '<p data-spacer="true" style="height: 30px; margin: 0;"></p>' },
    { name: 'Button', icon: Play, html: '<a data-type="custom-button" href="#" style="display: inline-block; background-color: #2563eb; color: #ffffff; border-radius: 6px; padding: 10px 20px; text-decoration: none; font-weight: bold; text-align: center;">Click Here</a>' },
    { name: 'Table', icon: TableIcon, html: '<table style="width: 100%; border-collapse: collapse;"><thead><tr><th>Col 1</th><th>Col 2</th></tr></thead><tbody><tr><td>Cell A</td><td>Cell B</td></tr></tbody></table>' }
  ];

  const handleDragStart = (e: React.DragEvent, type: string, html: string) => {
    const dragPayload = { type, html };
    e.dataTransfer.setData('application/tiptap-block', JSON.stringify(dragPayload));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleInsert = (html: string) => {
    if (editor) {
      editor.chain().focus().insertContent(html).run();
    }
  };

  // CONTENT tab handlers
  const updateTextProp = (property: string, value: string | number | null) => {
    if (!editor) return;

    if (property === 'bold') {
      editor.chain().focus().toggleBold().run();
    } else if (property === 'italic') {
      editor.chain().focus().toggleItalic().run();
    } else if (property === 'underline') {
      editor.chain().focus().toggleUnderline().run();
    } else if (property === 'alignment') {
      editor.chain().focus().setTextAlign(value as string).run();
    } else if (property === 'color') {
      editor.chain().focus().setColor(value as string).run();
    } else if (property === 'fontSize') {
      editor.chain().focus().setMark('textStyle', { fontSize: value as string }).run();
    } else if (property === 'level') {
      if (value === 0) {
        editor.chain().focus().setParagraph().run();
      } else {
        editor.chain().focus().toggleHeading({ level: value as 1 | 2 | 3 | 4 | 5 | 6 }).run();
      }
    }
  };

  const updateImageProp = (property: string, value: string) => {
    if (!editor) return;
    editor.chain().focus().updateAttributes('image', { [property]: value }).run();
  };

  const updateButtonProp = (property: string, value: string) => {
    if (!editor) return;
    
    // Map slice/store properties back to custom button extension attributes
    const keyMap: { [key: string]: string } = {
      label: 'label',
      url: 'url',
      buttonColor: 'color',
      textColor: 'textColor',
      borderRadius: 'borderRadius',
      padding: 'padding',
    };

    const attrName = keyMap[property] || property;
    editor.commands.updateButton({ [attrName]: value });
  };

  return (
    <div className="flex h-full w-80 flex-col border-r border-slate-200 bg-white select-none">
      {/* Sidebar Tabs */}
      <div className="flex border-b border-slate-100 p-2">
        <button
          onClick={() => setActiveTab('format')}
          className={`flex-1 rounded-lg py-2 text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'format'
              ? 'bg-blue-50 text-blue-600 border border-blue-100 shadow-sm'
              : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <Layout className="h-3.5 w-3.5" />
          FORMAT
        </button>
        <button
          onClick={() => setActiveTab('content')}
          className={`flex-1 rounded-lg py-2 text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'content'
              ? 'bg-blue-50 text-blue-600 border border-blue-100 shadow-sm'
              : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <Sliders className="h-3.5 w-3.5" />
          CONTENT
        </button>
      </div>

      {/* Tab Panels */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'format' ? (
          <div className="space-y-6">
            {/* 1. Layouts */}
            <div>
              <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                Layout Columns (Tables)
              </h5>
              <div className="grid grid-cols-2 gap-2">
                {layouts.map((lay) => (
                  <div
                    key={lay.name}
                    draggable
                    onDragStart={(e) => handleDragStart(e, 'layout', lay.html)}
                    onClick={() => handleInsert(lay.html)}
                    className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/50 p-3 text-center cursor-grab hover:bg-blue-50/20 hover:border-blue-300 transition duration-200 active:cursor-grabbing group"
                  >
                    <span className="text-sm font-bold text-slate-400 group-hover:text-blue-500 mb-1 leading-none">
                      {lay.icon}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-600">{lay.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Static Blocks */}
            <div>
              <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                Predefined Blocks
              </h5>
              <div className="space-y-2">
                {staticBlocks.map((block) => (
                  <div
                    key={block.name}
                    draggable
                    onDragStart={(e) => handleDragStart(e, 'block', block.html)}
                    onClick={() => handleInsert(block.html)}
                    className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white p-2.5 cursor-grab hover:bg-blue-50/20 hover:border-blue-300 transition duration-200 active:cursor-grabbing group"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-xs font-semibold text-slate-800">{block.name}</div>
                      <div className="text-[10px] text-slate-400 leading-tight">{block.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Basic Elements */}
            <div>
              <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                Basic Elements
              </h5>
              <div className="grid grid-cols-2 gap-2">
                {elements.map((el) => {
                  const Icon = el.icon;
                  return (
                    <div
                      key={el.name}
                      draggable
                      onDragStart={(e) => handleDragStart(e, 'element', el.html)}
                      onClick={() => handleInsert(el.html)}
                      className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white p-2.5 cursor-grab hover:bg-blue-50/20 hover:border-blue-300 transition duration-200 active:cursor-grabbing group"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded bg-slate-50 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-500 transition">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-700 text-left">{el.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* CONTENT TAB */
          <div className="h-full">
            {selectedProps.type ? (
              <div className="space-y-6">
                <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md uppercase tracking-wider">
                    {selectedProps.type} Properties
                  </span>
                </div>

                {/* HEADING OR PARAGRAPH PROPERTIES */}
                {selectedProps.type.startsWith('h') || selectedProps.type === 'p' ? (
                  <div className="space-y-4">
                    {/* Font Size & Tag Level */}
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Element Type / Tag
                      </label>
                      <select
                        value={selectedProps.type === 'p' ? 'p' : selectedProps.type.replace('h', '')}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateTextProp('level', val === 'p' ? 0 : parseInt(val));
                        }}
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-blue-500 transition"
                      >
                        <option value="p">Paragraph</option>
                        <option value="1">Heading 1 (Hero)</option>
                        <option value="2">Heading 2 (Section)</option>
                        <option value="3">Heading 3 (Subsection)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Font Size (inline span style)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={selectedProps.fontSize || '16px'}
                          onChange={(e) => updateTextProp('fontSize', e.target.value)}
                          placeholder="e.g. 24px"
                          className="w-2/3 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 transition"
                        />
                        <span className="text-[10px] text-slate-400">px, em, pt</span>
                      </div>
                    </div>

                    {/* Text Alignment */}
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Alignment
                      </label>
                      <div className="flex items-center gap-1 rounded-lg border border-slate-200 p-0.5 w-max bg-slate-50/50">
                        {(['left', 'center', 'right', 'justify'] as const).map((align) => {
                          const IconMap = {
                            left: AlignLeft,
                            center: AlignCenter,
                            right: AlignRight,
                            justify: AlignJustify,
                          };
                          const Icon = IconMap[align];
                          return (
                            <button
                              key={align}
                              onClick={() => updateTextProp('alignment', align)}
                              className={`p-1.5 rounded transition ${
                                selectedProps.alignment === align
                                  ? 'bg-white text-blue-600 shadow-sm'
                                  : 'text-slate-500 hover:bg-white'
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Formatting Styles */}
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Formatting
                      </label>
                      <div className="flex items-center gap-1 rounded-lg border border-slate-200 p-0.5 w-max bg-slate-50/50">
                        <button
                          onClick={() => updateTextProp('bold', null)}
                          className={`p-1.5 rounded transition ${
                            selectedProps.bold ? 'bg-white text-blue-600 shadow-sm font-bold' : 'text-slate-500 hover:bg-white'
                          }`}
                        >
                          <Bold className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => updateTextProp('italic', null)}
                          className={`p-1.5 rounded transition ${
                            selectedProps.italic ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:bg-white'
                          }`}
                        >
                          <Italic className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => updateTextProp('underline', null)}
                          className={`p-1.5 rounded transition ${
                            selectedProps.underline ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:bg-white'
                          }`}
                        >
                          <UnderlineIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Font Color */}
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Text Color
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={selectedProps.color || '#000000'}
                          onChange={(e) => updateTextProp('color', e.target.value)}
                          className="h-8 w-8 cursor-pointer rounded border border-slate-200 p-0"
                        />
                        <input
                          type="text"
                          value={selectedProps.color || '#000000'}
                          onChange={(e) => updateTextProp('color', e.target.value)}
                          className="flex-1 rounded-lg border border-slate-200 px-2 py-1 text-xs font-mono outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ) : null}

                {/* IMAGE PROPERTIES */}
                {selectedProps.type === 'image' ? (
                  <div className="space-y-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Image Source URL
                      </label>
                      <input
                        type="text"
                        value={selectedProps.src || ''}
                        onChange={(e) => updateImageProp('src', e.target.value)}
                        placeholder="https://example.com/image.png"
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 transition"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Width
                      </label>
                      <input
                        type="text"
                        value={selectedProps.width || '100%'}
                        onChange={(e) => updateImageProp('width', e.target.value)}
                        placeholder="e.g. 100% or 300px"
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 transition"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Alt Text
                      </label>
                      <input
                        type="text"
                        value={selectedProps.alt || ''}
                        onChange={(e) => updateImageProp('alt', e.target.value)}
                        placeholder="Description of the image..."
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 transition"
                      />
                    </div>
                  </div>
                ) : null}

                {/* BUTTON PROPERTIES */}
                {selectedProps.type === 'customButton' ? (
                  <div className="space-y-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Button Label
                      </label>
                      <input
                        type="text"
                        value={selectedProps.label || ''}
                        onChange={(e) => updateButtonProp('label', e.target.value)}
                        placeholder="e.g. Get Started"
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 transition"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Destination Link (URL)
                      </label>
                      <input
                        type="text"
                        value={selectedProps.url || ''}
                        onChange={(e) => updateButtonProp('url', e.target.value)}
                        placeholder="https://example.com"
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 transition"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Background Color
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={selectedProps.buttonColor || '#2563eb'}
                          onChange={(e) => updateButtonProp('buttonColor', e.target.value)}
                          className="h-8 w-8 cursor-pointer rounded border border-slate-200 p-0"
                        />
                        <input
                          type="text"
                          value={selectedProps.buttonColor || '#2563eb'}
                          onChange={(e) => updateButtonProp('buttonColor', e.target.value)}
                          className="flex-1 rounded-lg border border-slate-200 px-2 py-1 text-xs font-mono outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Text Color
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={selectedProps.textColor || '#ffffff'}
                          onChange={(e) => updateButtonProp('textColor', e.target.value)}
                          className="h-8 w-8 cursor-pointer rounded border border-slate-200 p-0"
                        />
                        <input
                          type="text"
                          value={selectedProps.textColor || '#ffffff'}
                          onChange={(e) => updateButtonProp('textColor', e.target.value)}
                          className="flex-1 rounded-lg border border-slate-200 px-2 py-1 text-xs font-mono outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 flex items-center justify-between">
                        <span>Border Radius</span>
                        <span className="font-semibold text-slate-600">{selectedProps.borderRadius || '6px'}</span>
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="24"
                        value={parseInt(selectedProps.borderRadius || '6') || 0}
                        onChange={(e) => updateButtonProp('borderRadius', `${e.target.value}px`)}
                        className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-[9px] text-slate-400 font-semibold mt-1">
                        <span>Square (0px)</span>
                        <span>Round (24px)</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Padding Size
                      </label>
                      <select
                        value={selectedProps.padding || '10px 20px'}
                        onChange={(e) => updateButtonProp('padding', e.target.value)}
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-blue-500 transition"
                      >
                        <option value="6px 12px">Small (6px 12px)</option>
                        <option value="10px 20px">Default (10px 20px)</option>
                        <option value="14px 28px">Large (14px 28px)</option>
                      </select>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center p-4">
                <Paintbrush className="h-10 w-10 text-slate-300 mb-2.5" />
                <h6 className="text-xs font-bold text-slate-800">No element selected</h6>
                <p className="text-[10px] text-slate-400 mt-1 max-w-[180px]">
                  Click on any text, image or button inside the editor canvas to customize its styles here.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
