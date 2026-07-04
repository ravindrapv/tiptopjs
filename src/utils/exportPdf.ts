export async function exportPdf(elementId: string, filename: string) {
  if (typeof window === 'undefined') return;
  
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id ${elementId} not found`);
    return;
  }

  try {
    // Dynamically import to prevent SSR errors in Next.js
    const html2pdf = (await import('html2pdf.js')).default;
    
    // Create copy of the element to apply clean PDF formatting
    const printElement = element.cloneNode(true) as HTMLElement;
    
    // Remove ProseMirror editing specific classes and guides for a clean PDF look
    printElement.querySelectorAll('.column-resize-handle').forEach(el => el.remove());
    printElement.querySelectorAll('[data-spacer]').forEach(el => {
      const spacerEl = el as HTMLElement;
      spacerEl.style.border = 'none';
      spacerEl.innerHTML = '';
    });
    
    // Format spacing and fit-to-width
    printElement.style.width = '100%';
    printElement.style.maxWidth = '800px';
    printElement.style.margin = '0 auto';
    printElement.style.padding = '20px';
    printElement.style.boxShadow = 'none';
    printElement.style.backgroundColor = '#ffffff';

    const opt = {
      margin: 10,
      filename: filename.endsWith('.pdf') ? filename : `${filename}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true, 
        logging: false,
        backgroundColor: '#ffffff'
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait' 
      }
    };

    await html2pdf().from(printElement).set(opt).save();
  } catch (error) {
    console.error('Failed to generate PDF:', error);
  }
}
export default exportPdf;
