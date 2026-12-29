import pdfGenerateAnim from "#/assets/lottie/pdf-generate.json";

import type { CaseStudyDetailsType } from "../caseStudy.schema";

export const browserPdfGeneration: CaseStudyDetailsType = {
  slug: "browser-pdf-generation",
  lottieIconData: pdfGenerateAnim,
  title: "Browser-side PDF Generation with @react-pdf/renderer",
  summary:
    "Generating PDFs in the browser with React components to avoid server-side rendering costs for document-style outputs.",
  category: "Performance Optimization",
  categoryId: "performance-optimization",
  caseStudyType: "Engineering exploration",
  featured: false,
  technologies: [
    { name: "React", slug: "react" },
    { name: "TypeScript", slug: "typescript" },
    "@react-pdf/renderer",
  ],
  relatedProjects: [],
  tldr: {
    problem:
      "Server-side PDF generation adds backend CPU load and infrastructure complexity for documents that can be built from data already in the client.",
    solution:
      "Render PDFs in the browser using React PDF components and let the user preview/download the result.",
    decision:
      "Use browser-side generation for user-specific, on-demand documents; keep server-side generation for authoritative, scheduled, or sensitive workflows.",
    outcome:
      "Fast user feedback and no dedicated PDF rendering service for this use case. The trade-off is browser/device limits and font/layout constraints.",
  },
  context: [
    "Some products need downloadable PDFs: invoices, reports, summaries, resumes. A server can render them, but that means backend templates, CPU work and storage/cleanup concerns.",
    "When the data is already on the client and the document is user-triggered, browser-side generation can be enough.",
  ],
  problem: [
    "Server rendering introduces an extra request/response path and backend load.",
    "Document templates may duplicate UI logic already present in the frontend.",
    "Generated files need storage, expiry and access control when created server-side.",
  ],
  investigation: [
    "Identified document requirements: page size, fonts, pagination, images, dynamic data.",
    "Evaluated browser generation: good for on-demand user documents; limited for heavy/high-volume/server-authoritative documents.",
    "Checked @react-pdf/renderer constraints: React component model, font registration, layout differences from HTML/CSS.",
  ],
  requirements: [
    "Generate a readable PDF from current application data.",
    "Allow preview and download.",
    "Keep layout predictable across common browsers.",
    "Avoid sending sensitive document data to an extra rendering service unless required.",
  ],
  proposedArchitecture: {
    intro:
      "A React PDF document component receives typed data and renders to a Blob/download link in the browser.",
    points: [
      "Data source: application state/API response already available to client.",
      "Document: @react-pdf/renderer components (Document/Page/View/Text/Image).",
      "Output: preview or Blob download.",
      "Server: only provides source data and auth; no PDF rendering endpoint needed for this path.",
    ],
  },
  implementation: [
    {
      type: "code",
      title: "Document component (simplified)",
      language: "tsx",
      code: `import { Document, Page, Text, View, StyleSheet, PDFDownloadLink } from "@react-pdf/renderer";

const styles = StyleSheet.create({ page: { padding: 32 }, title: { fontSize: 18 } });

function ReportDoc({ data }: { data: Report }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>{data.title}</Text>
        <View>{data.items.map((it) => <Text key={it.id}>{it.label}</Text>)}</View>
      </Page>
    </Document>
  );
}

<PDFDownloadLink document={<ReportDoc data={data} />} fileName="report.pdf">
  Download PDF
</PDFDownloadLink>`,
    },
    {
      type: "list",
      title: "Practical constraints",
      items: [
        "Register fonts explicitly for consistent rendering.",
        "Test pagination with long content; browser PDFs do not behave like HTML flow.",
        "Keep images optimized; large images increase memory use.",
        "For authoritative documents (invoices/tax/legal), consider server-side generation and storage.",
      ],
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "Browser-side for on-demand documents",
          chosen: "@react-pdf/renderer in client.",
          why: "Removes a rendering backend for user-triggered documents and gives immediate feedback.",
          alternatives:
            "Server-side PDF renderer; headless browser; pre-generated templates.",
          advantages: [
            "No PDF server",
            "Immediate preview/download",
            "Uses app data directly",
          ],
          disadvantages: [
            "Browser memory/CPU limits",
            "Layout differences from web CSS",
            "Less suitable for official archival",
          ],
          tradeoff:
            "Simple and fast for user documents, not a universal replacement for server-side PDF workflows.",
        },
      ],
    },
  ],
  verification: [
    "Generate PDFs with short and long data sets.",
    "Test download and preview on major browsers.",
    "Verify fonts and page breaks.",
    "Check memory behavior on lower-end devices for large documents.",
  ],
  outcome: [
    "The user can generate and download a PDF without a dedicated server rendering endpoint.",
    "The architecture stays simple for on-demand, user-specific documents.",
  ],
  limitations: [
    "Large documents can be memory heavy in browser.",
    "Layout is not normal HTML/CSS.",
    "Not ideal for canonical/archived documents that must be generated identically server-side.",
  ],
  futureImprovements: [
    "Move heavy generation to a Web Worker where possible.",
    "Add server-side fallback for official documents.",
    "Add document versioning/templates for regulated outputs.",
  ],
  takeaways: [
    "Choose where PDFs are generated based on authority and workload.",
    "Browser-side rendering is good for on-demand user documents.",
    "Validate layout and memory with realistic document sizes.",
  ],
};
