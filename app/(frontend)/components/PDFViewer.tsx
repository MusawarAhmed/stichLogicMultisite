'use client';

import { useState, useEffect } from 'react';

/**
 * Implementation Steps for PDF Integration with Dynamic Highlights:
 * 
 * 1. Install Required Packages:
 *    Run `npm install react-pdf` (for basic rendering) or 
 *    `npm install react-pdf-highlighter` (recommended for built-in highlight support).
 *    
 *    For this example, we assume `react-pdf-highlighter` as it handles coordinates and 
 *    overlays out of the box.
 * 
 * 2. Supabase Integration:
 *    Fetch coordinates from the `pdf_highlights` table. The table stores page_number, 
 *    x_coord, y_coord, width, and height.
 * 
 * 3. Worker Setup:
 *    `react-pdf` relies on PDF.js workers. You usually need to configure the worker 
 *    path in Next.js.
 * 
 * 4. Google Drive Note:
 *    To stream a PDF directly from Google Drive, the file MUST have "Anyone with the link" 
 *    access, and you should use the export or direct download endpoint, e.g.,
 *    `https://drive.google.com/uc?export=download&id=YOUR_FILE_ID`
 *    Be aware of CORS issues when fetching directly from browser. A Next.js API route 
 *    proxy is highly recommended.
 */

// Mock data representing what you'd fetch from Supabase
const mockHighlights = [
  {
    id: 'highlight-1',
    page_number: 1,
    x_coord: 120,
    y_coord: 250,
    width: 200,
    height: 18,
    content: "Important cloud concept",
  }
];

export default function PDFViewer({ 
  fileUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", 
  materialId = "" 
}) {
  const [highlights, setHighlights] = useState(mockHighlights);
  const [loading, setLoading] = useState(true);

  // In a real implementation with react-pdf-highlighter, it would look like this:
  /*
  import { PdfLoader, PdfHighlighter, Highlight, Popup } from 'react-pdf-highlighter';
  
  return (
    <PdfLoader url={fileUrl} beforeLoad={<div className="p-4">Loading PDF...</div>}>
      {(pdfDocument) => (
        <PdfHighlighter
          pdfDocument={pdfDocument}
          enableAreaSelection={event => event.altKey}
          onScrollChange={resetHash}
          scrollRef={scrollTo => {
            // function to scroll to highlight
          }}
          onSelectionFinished={(
            position,
            content,
            hideTipAndSelection,
            transformSelection
          ) => {
             // Save to Supabase here
             // supabase.from('pdf_highlights').insert({...})
          }}
          highlightTransform={(
            highlight,
            index,
            setTip,
            hideTip,
            viewportToScaled,
            screenshot,
            isScrolledTo
          ) => {
            return (
              <Highlight
                isScrolledTo={isScrolledTo}
                position={highlight.position}
                comment={highlight.comment}
              />
            );
          }}
          highlights={highlights}
        />
      )}
    </PdfLoader>
  )
  */

  return (
    <div className="flex flex-col h-full bg-zinc-100 border border-zinc-200 rounded-xl overflow-hidden">
      <div className="p-3 bg-zinc-800 text-white flex justify-between items-center text-sm">
        <span>PDF Viewer Overlay Engine</span>
        <span className="bg-zinc-700 px-2 py-1 rounded">Proxy Ready</span>
      </div>
      <div className="flex-1 p-8 flex flex-col items-center justify-center text-zinc-500">
        <svg className="w-12 h-12 mb-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="font-medium text-zinc-700 mb-2">PDF & Highlight Implementation Guide</p>
        <p className="max-w-md text-center text-sm">
          To render <code>{fileUrl}</code> with highlights, we recommend using <strong>react-pdf-highlighter</strong>. 
          The component code is documented in this file (`/app/(frontend)/components/PDFViewer.tsx`).
        </p>
        <div className="mt-6 p-4 bg-white border border-zinc-200 rounded-lg text-left text-xs font-mono w-full max-w-lg overflow-auto">
          {`// Supabase Fetch Example
const { data } = await supabase
  .from('pdf_highlights')
  .select('*')
  .eq('material_id', materialId);
  
setHighlights(data);`}
        </div>
      </div>
    </div>
  );
}
