declare module 'html-to-docx' {
  const htmlToDocx: (
    htmlString: string,
    headerHTMLString?: string | null,
    options?: Record<string, unknown>,
    footerHTMLString?: string | null
  ) => Promise<Blob>;
  export default htmlToDocx;
}

declare module 'html2pdf.js' {
  interface Html2PdfOptions {
    margin?: number | [number, number] | [number, number, number, number];
    filename?: string;
    image?: { type: string; quality: number };
    html2canvas?: Record<string, unknown>;
    jsPDF?: Record<string, unknown>;
  }

  interface Html2Pdf {
    set: (options: Html2PdfOptions) => Html2Pdf;
    from: (element: HTMLElement) => Html2Pdf;
    save: () => Promise<void>;
  }

  const html2pdf: () => Html2Pdf;
  export default html2pdf;
}
