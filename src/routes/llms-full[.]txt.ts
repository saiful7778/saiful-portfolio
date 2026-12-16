import { createFileRoute } from "@tanstack/react-router";

import { currentLocale } from "#/lib/i18n";
import { llmsFullTxt } from "#/lib/llms";

export const Route = createFileRoute("/llms-full.txt")({
  server: {
    handlers: {
      GET: () => {
        return new Response(llmsFullTxt(currentLocale()), {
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
