import { NextResponse } from 'next/server';
import htmlToDocx from 'html-to-docx';

export async function POST(request: Request) {
  try {
    const { html, filename } = await request.json();
    
    // Package HTML in standard body structure
    const documentHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
        </head>
        <body style="font-family: Arial, sans-serif;">
          ${html}
        </body>
      </html>
    `;

    const docxBlob = await htmlToDocx(
      documentHtml,
      null,
      {
        table: { row: { cantSplit: true } },
        footer: true,
        header: true,
        pageNumber: true,
        orientation: 'portrait',
        margins: {
          top: 1440,
          right: 1440,
          bottom: 1440,
          left: 1440,
        },
      }
    );

    // Return the docx blob as a response with appropriate headers
    return new NextResponse(docxBlob, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename="${filename || 'document'}.docx"`,
      },
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error('API Docx export error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to generate Word document' },
      { status: 500 }
    );
  }
}
