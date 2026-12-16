import { createFileRoute } from "@tanstack/react-router";

import { currentLocale } from "#/lib/i18n";
import { llmsTxt } from "#/lib/llms";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () => {
        return new Response(llmsTxt(currentLocale()), {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
            Vary: "Cookie",
          },
        });
      },
    },
  },
});
