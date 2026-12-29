import imageProcessAnim from "#/assets/lottie/image-process.json";

import type { CaseStudyDetailsType } from "../caseStudy.schema";

export const browserImageProcessing: CaseStudyDetailsType = {
  slug: "browser-image-processing",
  lottieIconData: imageProcessAnim,
  title: "Moving Image Processing to the Browser",
  summary:
    "Reducing unnecessary server work by resizing and compressing images in the browser before upload, while keeping server-side validation.",
  category: "Performance Optimization",
  categoryId: "performance-optimization",
  caseStudyType: "Engineering exploration",
  featured: false,
  technologies: [
    { name: "TypeScript", slug: "typescript" },
    { name: "React", slug: "react" },
  ],
  relatedProjects: [],
  tldr: {
    problem:
      "Uploading original camera images wastes bandwidth and makes the server do predictable resizing/compression work.",
    solution:
      "Use browser APIs to resize/compress before upload, then validate and store the result on the server.",
    decision:
      "Move convenient, non-authoritative transforms to the client; keep security/validation on the server.",
    outcome:
      "Smaller uploads and less avoidable server processing. The trade-off is browser variability and memory limits on large images.",
  },
  context: [
    "User-uploaded images often come directly from cameras and are much larger than the product needs.",
    "For common cases like avatars, thumbnails and document images, the client can prepare a reasonable file before upload.",
  ],
  problem: [
    "Large originals increase upload time, especially on mobile networks.",
    "Server-side resizing adds CPU work and queue pressure for predictable transformations.",
    "Accepting huge files also increases storage and bandwidth costs.",
  ],
  investigation: [
    "Measured the real need: what dimensions/quality does the product actually require?",
    "Checked browser capabilities: Canvas, createImageBitmap, OffscreenCanvas (where available).",
    "Identified limits: large images consume memory; mobile devices vary; some formats/EXIF behaviors differ.",
  ],
  requirements: [
    "Produce a smaller image suitable for the product use case.",
    "Keep UX responsive (preview, progress, clear errors).",
    "Never trust client output as a security boundary.",
    "Fall back gracefully when processing fails.",
  ],
  proposedArchitecture: {
    intro:
      "Client reads file -> draws to canvas/bitmap at target size -> exports compressed blob -> uploads. Server validates type/size/dimensions and stores.",
    points: [
      "Client: validate basic type/size, resize, compress, preview.",
      "Upload: send optimized file plus metadata.",
      "Server: verify MIME/signature, enforce limits, optionally re-process for critical paths.",
    ],
  },
  implementation: [
    {
      type: "code",
      title: "Resize with Canvas (simplified)",
      language: "ts",
      code: `async function resizeImage(file: File, maxWidth: number) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, maxWidth / img.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob>((res) =>
    canvas.toBlob((b) => res(b!), "image/jpeg", 0.82)
  );
  return new File([blob], file.name.replace(/[.][^.]+$/, ".jpg"), { type: "image/jpeg" });
}`,
    },
    {
      type: "list",
      title: "Guardrails",
      items: [
        "Validate file type and max input size before processing.",
        "Set sensible target dimensions/quality per use case.",
        "Show preview and allow retry if processing fails.",
        "On server: verify real file signature, not just extension/mime.",
        "For critical media pipelines, keep server-side processing as the final authority.",
      ],
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "Client-side first, server-side authority",
          chosen: "Do convenience transforms in browser; validate on server.",
          why: "Reduces avoidable upload and CPU costs while keeping security intact.",
          alternatives: "Server-only processing; third-party media service.",
          advantages: [
            "Smaller uploads",
            "Faster perceived flow",
            "Less routine server work",
          ],
          disadvantages: [
            "Browser/device variability",
            "Memory use on large images",
            "Not a security control",
          ],
          tradeoff:
            "Better efficiency for common cases, with server validation still required.",
        },
      ],
    },
  ],
  verification: [
    "Test large camera images and confirm output dimensions/size.",
    "Test unsupported/corrupt files and confirm clear errors.",
    "Upload result and confirm server accepts valid files and rejects invalid ones.",
    "Test on low-memory mobile conditions when possible.",
  ],
  outcome: [
    "Common image uploads become smaller and faster to send.",
    "Server handles less predictable resize work, but still validates every upload.",
  ],
  limitations: [
    "Very large images can exhaust browser memory.",
    "Color/EXIF/format behavior can vary by browser.",
    "Client-side processing cannot replace server-side validation.",
  ],
  futureImprovements: [
    "Use OffscreenCanvas/Web Worker for heavy images.",
    "Add AVIF/WebP output when appropriate.",
    "Add server-side fallback processing for critical assets.",
  ],
  takeaways: [
    "Move cheap, non-authoritative work closer to the user.",
    "Never make browser-side processing a trust boundary.",
    "Design for failure and fallback as well as the happy path.",
  ],
};
