export function ArchDiagram({ name }: { name: string }) {
  // simple reusable SVG diagrams by name
  if (name === "websocket-redis") return <WebsocketRedisDiagram />;
  return null;
}

function WebsocketRedisDiagram() {
  return (
    <figure className="my-6 overflow-x-auto rounded-2xl border bg-muted/30 p-4">
      <svg
        viewBox="0 0 760 260"
        role="img"
        aria-label="WebSocket scaling with Redis adapter"
        className="min-w-140 w-full h-auto"
      >
        <defs>
          <marker
            id="arr"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 z" fill="currentColor" />
          </marker>
        </defs>
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-foreground/70"
        >
          <rect x="20" y="90" width="110" height="60" rx="10" />
          <text
            x="75"
            y="125"
            textAnchor="middle"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            Clients
          </text>
          <rect x="180" y="90" width="120" height="60" rx="10" />
          <text
            x="240"
            y="118"
            textAnchor="middle"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            Load balancer
          </text>
          <text
            x="240"
            y="136"
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            stroke="none"
          >
            (sticky sessions)
          </text>
          <rect x="360" y="30" width="140" height="60" rx="10" />
          <text
            x="430"
            y="65"
            textAnchor="middle"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            Socket.IO A
          </text>
          <rect x="360" y="150" width="140" height="60" rx="10" />
          <text
            x="430"
            y="185"
            textAnchor="middle"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            Socket.IO B
          </text>
          <rect x="580" y="90" width="140" height="60" rx="10" />
          <text
            x="650"
            y="118"
            textAnchor="middle"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            Redis
          </text>
          <text
            x="650"
            y="136"
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            stroke="none"
          >
            Pub/Sub adapter
          </text>
          <line x1="130" y1="120" x2="178" y2="120" markerEnd="url(#arr)" />
          <line x1="300" y1="110" x2="358" y2="70" markerEnd="url(#arr)" />
          <line x1="300" y1="130" x2="358" y2="170" markerEnd="url(#arr)" />
          <line x1="500" y1="65" x2="578" y2="105" markerEnd="url(#arr)" />
          <line x1="500" y1="175" x2="578" y2="135" markerEnd="url(#arr)" />
          <line x1="578" y1="115" x2="502" y2="75" markerEnd="url(#arr)" />
          <line x1="578" y1="125" x2="502" y2="165" markerEnd="url(#arr)" />
        </g>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
        Events propagate across instances via Redis Pub/Sub; the database (not
        shown) stores durable message history.
      </figcaption>
    </figure>
  );
}
