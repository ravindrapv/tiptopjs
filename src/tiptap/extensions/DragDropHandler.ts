import { Extension } from '@tiptap/core';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import { DOMParser } from '@tiptap/pm/model';

export const DragDropHandler = Extension.create({
  name: 'dragDropHandler',

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey('dragDropHandler'),
        props: {
          handleDrop(view, event) {
            const dragData = event.dataTransfer?.getData('application/tiptap-block');
            if (!dragData) return false;

            try {
              const { html } = JSON.parse(dragData);
              if (!html) return false;

              // Find coordinates of drop
              const coordinates = view.posAtCoords({ left: event.clientX, top: event.clientY });
              if (!coordinates) return false;

              event.preventDefault();

              const { state, dispatch } = view;
              
              // Create temporary container and parse HTML to ProseMirror nodes
              const container = document.createElement('div');
              container.innerHTML = html.trim();
              
              const slice = DOMParser.fromSchema(state.schema).parseSlice(container);
              const transaction = state.tr.insert(coordinates.pos, slice.content);
              
              dispatch(transaction);
              
              // Focus editor
              setTimeout(() => {
                view.focus();
              }, 50);

              return true;
            } catch (err) {
              console.error('Error handling dropped block content:', err);
              return false;
            }
          },
        },
      }),
    ];
  },
});
export default DragDropHandler;
