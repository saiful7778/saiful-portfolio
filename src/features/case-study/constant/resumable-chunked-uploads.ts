import uploadChunksAnim from "#/assets/lottie/upload-chunks.json";

import type { CaseStudyDetailsType } from "../caseStudy.schema";

export const resumableChunkedUploads: CaseStudyDetailsType = {
  slug: "resumable-chunked-uploads",
  lottieIconData: uploadChunksAnim,
  title: "Resumable Chunked Uploads for Large Video Files",
  summary:
    "Designing a chunked upload flow so large video files can survive network interruptions, be validated, and assembled safely on the server.",
  category: "File and Media Processing",
  categoryId: "file-and-media-processing",
  caseStudyType: "Engineering exploration",
  featured: true,
  technologies: [
    { name: "Node.js", slug: "nodedotjs" },
    { name: "TypeScript", slug: "typescript" },
    "FFmpeg",
    { name: "Redis", slug: "redis" },
  ],
  relatedProjects: [],
  tldr: {
    problem:
      "Large video uploads fail on unstable networks and are expensive to restart from zero; single-request uploads also stress memory and timeouts.",
    solution:
      "Split files into chunks, track upload sessions, retry only missing chunks, then assemble and process the file after validation.",
    decision:
      "Treat upload as a resumable session with server-side chunk tracking and integrity checks; separate upload from transcoding/streaming.",
    outcome:
      "A more resilient upload path with clear states. It adds session management and storage/cleanup complexity.",
  },
  context: [
    "Video files are large and uploads can take minutes. Mobile or unstable connections make single-shot uploads unreliable.",
    "The system needs a way to accept data incrementally and know what is already received.",
  ],
  problem: [
    "A single failed request wastes the whole upload.",
    "Large request bodies can hit proxy limits, timeouts and memory pressure.",
    "The server needs to know chunk order and when the file is complete.",
    "Incomplete uploads must be cleaned up safely.",
  ],
  investigation: [
    "Mapped the flow: create upload session -> upload chunks -> verify -> assemble -> enqueue processing.",
    "Identified trust boundaries: file size/type, chunk index, session ownership, storage path.",
    "Separated concerns: upload transport, assembly, and media processing (FFmpeg/transcoding) are different stages.",
  ],
  requirements: [
    "Resume after interruption without re-uploading completed chunks.",
    "Validate file metadata and chunk boundaries.",
    "Prevent unauthorized access to another user's upload session.",
    "Assemble atomically and only after all chunks are present.",
    "Clean up expired/incomplete sessions.",
  ],
  proposedArchitecture: {
    intro:
      "The client creates an upload session, sends numbered chunks, then asks the server to complete the upload.",
    points: [
      "Upload session record: file name, size, mime, expected chunks, owner, expiry.",
      "Chunk endpoint: accepts `uploadId`, `chunkIndex`, bytes; stores chunk to temp storage.",
      "Completion endpoint: verifies all chunks exist, assembles file, checks integrity, enqueues processing.",
      "Background cleanup: removes expired sessions/chunks.",
    ],
  },
  implementation: [
    {
      type: "code",
      title: "Session and chunk flow (simplified)",
      intro: "The server tracks state; the client retries only missing chunks.",
      language: "ts",
      code: `// 1) create session
POST /uploads { filename, size, mime } -> { uploadId, chunkSize }

// 2) upload chunk (idempotent by uploadId+index)
PUT /uploads/:uploadId/chunks/:index  (binary body)

// 3) report status for resume
GET /uploads/:uploadId -> { received: [0,1,2,5] }

// 4) complete
POST /uploads/:uploadId/complete -> 202 Accepted`,
    },
    {
      type: "list",
      title: "Safety checks",
      items: [
        "Verify authenticated user owns uploadId.",
        "Enforce max file size and allowed mime types.",
        "Validate chunk index range and chunk size (except final chunk).",
        "Write chunks to a temp location with server-generated paths.",
        "Assemble to final storage only after all chunks are present.",
        "Store checksum/size and verify before marking complete.",
      ],
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "Server-tracked resumable sessions",
          chosen: "Upload session + chunk index tracking.",
          why: "Allows the client to ask which chunks are missing and retry only those.",
          alternatives:
            "Single PUT upload; browser-only retry from start; presigned multipart to object storage.",
          advantages: [
            "Resumable",
            "Clear state",
            "Works over unstable networks",
          ],
          disadvantages: ["More endpoints/state", "Cleanup required"],
          tradeoff: "More complexity for much better large-file reliability.",
        },
        {
          title: "Separate upload from processing",
          chosen:
            "Complete upload first, then enqueue FFmpeg/transcoding work.",
          why: "Upload and media processing have different runtimes and failure modes.",
          tradeoff:
            "Users wait for processing after upload, but the system stays simpler and more observable.",
        },
      ],
    },
  ],
  verification: [
    "Upload a file, interrupt mid-way, resume and confirm only missing chunks are sent.",
    "Send an out-of-range chunk index and confirm rejection.",
    "Attempt to complete with a missing chunk and confirm error.",
    "Complete a valid upload and confirm assembled file size matches expected.",
  ],
  outcome: [
    "The design makes large uploads resilient to interruption and keeps validation and assembly under server control.",
    "It also clarifies that upload, transcoding and streaming are separate problems.",
  ],
  limitations: [
    "Needs cleanup for abandoned sessions.",
    "Assembly can be I/O heavy for very large files.",
    "Client must implement chunking/resume logic.",
    "Does not include adaptive streaming by itself.",
  ],
  futureImprovements: [
    "Use object storage multipart upload for scale.",
    "Add per-chunk checksums.",
    "Add background transcoding pipeline and playback manifests.",
    "Add upload progress and expiration UI.",
  ],
  takeaways: [
    "Treat large file uploads as a state machine rather than a single request.",
    "Validation and ownership checks matter as much as the happy path.",
    "Separate upload, processing and delivery responsibilities.",
  ],
};
