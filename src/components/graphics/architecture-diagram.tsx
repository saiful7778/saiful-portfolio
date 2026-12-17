import * as msg from "#paraglide/messages";
import { m } from "motion/react";

import { ease } from "#/lib/motion";

const W = 760;
const H = 300;
const PHASE_SECONDS = 0.8;
const EPS = 0.0001;
const FADE = 0.18;

type Pt = { x: number; y: number };
type Dir = 0 | 1 | -1;

// One shared clock: client -> proxy -> api -> (auth + db) -> auth -> db, then back.
const packetSchedule: Record<string, ReadonlyArray<Dir>> = {
  "client-proxy": [1, 0, 0, 0, 0, 0, 0, -1],
  "proxy-api": [0, 1, 0, 0, 0, 0, -1, 0],
  "api-auth": [0, 0, 1, 0, 0, -1, 0, 0],
  "api-db": [0, 0, 1, 0, 0, -1, 0, 0],
  "auth-db": [0, 0, 0, 1, -1, 0, 0, 0],
};

function packetFrames(a: Pt, b: Pt, schedule: ReadonlyArray<Dir>) {
  const positionTimes: Array<number> = [];
  const opacityTimes: Array<number> = [];
  const cx: Array<number> = [];
  const cy: Array<number> = [];
  const opacity: Array<number> = [];
  let park = a;

  schedule.forEach((dir, phase) => {
    const start = phase / schedule.length;
    const end = (phase + 1) / schedule.length - EPS;
    const fade = (1 / schedule.length) * FADE;
    const from = dir === -1 ? b : a;
    const to = dir === 1 ? b : a;
    const idle = dir === 0;
    const p0 = idle ? park : from;
    const p1 = idle ? park : to;

    positionTimes.push(start, end);
    cx.push(p0.x, p1.x);
    cy.push(p0.y, p1.y);

    opacityTimes.push(start, start + fade, end - fade, end);
    opacity.push(0, idle ? 0 : 1, idle ? 0 : 1, 0);

    if (!idle) park = to;
  });

  return { positionTimes, opacityTimes, cx, cy, opacity };
}

export function ArchitectureDiagram() {
  const nodes = [
    {
      id: "client",
      x: 80,
      y: 150,
      title: "Browser",
      tech: "React · Vite",
    },
    {
      id: "proxy",
      x: 255,
      y: 150,
      title: "Reverse proxy",
      tech: "Caddy/Nginx",
    },
    { id: "api", x: 440, y: 150, title: "Backend API", tech: "Express/Hono" },
    { id: "auth", x: 440, y: 40, title: "Auth service", tech: "Express/Hono" },
    {
      id: "db",
      x: 660,
      y: 150,
      title: "Database",
      tech: "PostgreSQL · Prisma",
    },
  ] as const;
  const edges = [
    { id: "client-proxy", a: "client", b: "proxy", label: "HTTPS" },
    { id: "proxy-api", a: "proxy", b: "api", label: "HTTP" },
    { id: "api-auth", a: "api", b: "auth", label: "gRPC" },
    { id: "api-db", a: "api", b: "db", label: "SQL" },
    { id: "auth-db", a: "auth", b: "db", label: "SQL" },
  ] as const;
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const NW = 126;
  const NH = 58;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={msg.arch_aria()}
      className="block h-auto w-full"
      fill="none"
    >
      {/* edges */}
      {edges.map((e, i) => {
        const a = byId[e.a]!;
        const b = byId[e.b]!;
        const vertical = a.x === b.x;
        const x1 = vertical ? a.x : a.x + 1 * (NW / 2);
        const x2 = vertical ? b.x : b.x - 1 * (NW / 2);
        const y1 = vertical ? a.y - NH / 2 : a.y;
        const y2 = vertical ? b.y + NH / 2 : b.y;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const schedule = packetSchedule[e.id] ?? [];
        const cycle = (
          times: Array<number>,
          easeValue: "easeInOut" | "linear"
        ) => ({
          duration: PHASE_SECONDS * schedule.length,
          times,
          repeat: Infinity,
          delay: 2,
          ease: easeValue,
        });
        const frames = packetFrames(
          { x: x1, y: y1 },
          { x: x2, y: y2 },
          schedule
        );
        return (
          <g key={e.id}>
            <m.line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--brand)"
              strokeOpacity={0.5}
              strokeWidth="1.75"
              strokeDasharray="5 6"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.5 + i * 0.25 }}
            />
            <m.g
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 1 + i * 0.25 }}
            >
              <rect
                x={mx - 21}
                y={my - 11}
                width="42"
                height="20"
                rx="10"
                fill="var(--background)"
                stroke="var(--border)"
              />
              <text
                x={mx}
                y={my + 3.5}
                textAnchor="middle"
                fill="var(--muted-foreground)"
                className="font-mono"
                fontSize="10"
              >
                {e.label}
              </text>
            </m.g>
            {frames.positionTimes.length > 0 && (
              <m.circle
                r="4.5"
                fill="var(--brand)"
                initial={{ opacity: 0 }}
                animate={{
                  cx: frames.cx,
                  cy: frames.cy,
                  opacity: frames.opacity,
                }}
                transition={{
                  cx: cycle(frames.positionTimes, "easeInOut"),
                  cy: cycle(frames.positionTimes, "easeInOut"),
                  opacity: cycle(frames.opacityTimes, "linear"),
                }}
              />
            )}
          </g>
        );
      })}

      {nodes.map((n, i) => (
        <m.g
          key={n.id}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: i * 0.12, ease }}
        >
          <rect
            x={n.x - NW / 2}
            y={n.y - NH / 2}
            width={NW}
            height={NH}
            rx="14"
            fill="var(--card)"
            stroke="var(--border)"
          />
          <text
            x={n.x}
            y={n.y - 4}
            textAnchor="middle"
            fill="var(--foreground)"
            fontSize="12"
            fontWeight="600"
          >
            {n.title}
          </text>
          <text
            x={n.x}
            y={n.y + 15}
            textAnchor="middle"
            fill="var(--muted-foreground)"
            className="font-mono"
            fontSize="10"
          >
            {n.tech}
          </text>
        </m.g>
      ))}
    </svg>
  );
}
