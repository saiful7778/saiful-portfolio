import { createFileRoute } from "@tanstack/react-router";

import { makeHumansTxt } from "#/lib/humans";

export const Route = createFileRoute("/humans.txt")({
  server: {
    handlers: {
      GET: () => {
        return new Response(makeHumansTxt(), {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
