import { Node, mergeAttributes } from '@tiptap/core';
import { NodeSelection } from '@tiptap/pm/state';

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    customButton: {
      setButton: (attributes: { label: string; url: string; color?: string; textColor?: string; borderRadius?: string }) => ReturnType;
      updateButton: (attributes: Partial<{ label: string; url: string; color: string; textColor: string; borderRadius: string; padding: string }>) => ReturnType;
    };
  }
}

export const ButtonExtension = Node.create({
  name: 'customButton',
  group: 'inline',
  inline: true,
  selectable: true,
  atom: true,

  addAttributes() {
    return {
      label: { default: 'Click Here' },
      url: { default: '#' },
      color: { default: '#2563eb' }, // blue-600
      textColor: { default: '#ffffff' },
      borderRadius: { default: '6px' },
      padding: { default: '10px 20px' },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'a[data-type="custom-button"]',
        getAttrs: (element) => {
          if (typeof element === 'string') return {};
          const el = element as HTMLElement;
          return {
            label: el.innerText || el.textContent || '',
            url: el.getAttribute('href') || '#',
            color: el.style.backgroundColor || '#2563eb',
            textColor: el.style.color || '#ffffff',
            borderRadius: el.style.borderRadius || '6px',
            padding: el.style.padding || '10px 20px',
          };
        },
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const { label, url, color, textColor, borderRadius, padding } = HTMLAttributes;
    return [
      'a',
      mergeAttributes(
        {
          'data-type': 'custom-button',
          href: url,
          style: `display: inline-block; background-color: ${color}; color: ${textColor}; border-radius: ${borderRadius}; padding: ${padding}; text-decoration: none; font-weight: bold; text-align: center; border: 0; outline: none;`,
        }
      ),
      label,
    ];
  },

  addCommands() {
    return {
      setButton:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          });
        },
      updateButton:
        (attrs) =>
        ({ tr, state, dispatch }) => {
          const { selection } = state;
          
          // Check if selection is a node selection and matches our button
          if (selection instanceof NodeSelection) {
            if (selection.node.type.name === this.name) {
              if (dispatch) {
                const newAttrs = {
                  ...selection.node.attrs,
                  ...attrs,
                };
                tr.setNodeMarkup(selection.from, undefined, newAttrs);
              }
              return true;
            }
          }
          
          // Fallback: search selection range to see if there's a button node
          let found = false;
          state.doc.nodesBetween(selection.from, selection.to, (node, pos) => {
            if (node.type.name === this.name) {
              if (dispatch) {
                const newAttrs = {
                  ...node.attrs,
                  ...attrs,
                };
                tr.setNodeMarkup(pos, undefined, newAttrs);
              }
              found = true;
            }
          });
          
          return found;
        },
    };
  },
});
