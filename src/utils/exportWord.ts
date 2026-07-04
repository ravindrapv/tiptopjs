import { saveAs } from 'file-saver';

export async function exportWord(htmlContent: string, filename: string) {
  if (typeof window === 'undefined') return;

  try {
    // Clean editor HTML of ProseMirror UI markers
    let cleanHtml = htmlContent;
    cleanHtml = cleanHtml.replace(/class="[^"]*"/g, '');
    cleanHtml = cleanHtml.replace(/data-placeholder="[^"]*"/g, '');
    cleanHtml = cleanHtml.replace(/<div class="column-resize-handle"><\/div>/g, '');
    
    const response = await fetch('/api/export-docx', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        html: cleanHtml,
        filename: filename,
      }),
    });

    if (!response.ok) {
      throw new Error('Server returned an error during Word document generation');
    }

    const docxBlob = await response.blob();

    // Save using file-saver
    saveAs(docxBlob, filename.endsWith('.docx') ? filename : `${filename}.docx`);
  } catch (error) {
    console.error('Failed to export Word document via server API:', error);
    
    // Fallback: Create a basic HTML file but name it .doc, which Microsoft Word can parse natively
    try {
      const blob = new Blob([htmlContent], { type: 'application/msword' });
      saveAs(blob, filename.endsWith('.doc') ? filename : `${filename}.doc`);
      console.log('Fell back to Microsoft Word .doc HTML wrapper');
    } catch (fallbackError) {
      console.error('Word export fallback failed:', fallbackError);
    }
  }
}

export default exportWord;
