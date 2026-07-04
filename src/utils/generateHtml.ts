import { GlobalSettings, PageProperties } from '@/store/editorSlice';

export function generateHtml(
  editorHtml: string,
  settings: GlobalSettings,
  pageProps: PageProperties
): string {
  const { emailWidth, backgroundColor, defaultFont, defaultFontSize, defaultFontColor } = settings;
  const { title, language } = pageProps;

  // Map font names to CSS font stacks
  const fontStacks: { [key: string]: string } = {
    Arial: 'Arial, Helvetica, sans-serif',
    Inter: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    Georgia: 'Georgia, serif',
    'Courier New': '"Courier New", Courier, monospace',
    Verdana: 'Verdana, Geneva, sans-serif',
  };

  const fontStack = fontStacks[defaultFont] || 'Arial, Helvetica, sans-serif';

  return `<!DOCTYPE html>
<html lang="${language || 'en'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${title || 'Email Template'}</title>
  <style>
    /* Reset styles */
    body, p, h1, h2, h3, h4, h5, h6, table, td {
      margin: 0;
      padding: 0;
      font-family: ${fontStack};
      color: ${defaultFontColor};
    }
    body {
      background-color: ${backgroundColor};
      padding: 40px 0;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    .email-container {
      max-width: ${emailWidth}px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
      padding: 24px;
    }
    
    /* Document Elements styling */
    img {
      max-width: 100%;
      height: auto;
      display: block;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th, td {
      padding: 8px 12px;
      border: 1px solid #e2e8f0;
      text-align: left;
    }
    th {
      background-color: #f8fafc;
      font-weight: bold;
    }
    hr {
      border: none;
      border-top: 1px solid #e2e8f0;
      margin: 24px 0;
    }
    
    /* Typography overrides */
    h1, h2, h3, h4 {
      margin-bottom: 12px;
      color: #0f172a;
    }
    p {
      font-size: ${defaultFontSize}px;
      line-height: 1.6;
      margin-bottom: 16px;
    }
    
    /* Custom button resets */
    a[data-type="custom-button"] {
      display: inline-block !important;
      text-decoration: none !important;
    }
  </style>
</head>
<body>
  <div class="email-container">
    ${editorHtml}
  </div>
</body>
</html>
`;
}
