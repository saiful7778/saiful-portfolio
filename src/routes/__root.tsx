import * as msg from "#paraglide/messages";
import { localizeUrl } from "#paraglide/runtime.js";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import { MotionProvider } from "#/components/motion/provider";
import {
  THEME_SCRIPT,
  ThemeProvider,
} from "#/components/providers/theme-provider";
import { PublicNotFound } from "#/components/shared/PublicNotFound";
import { DirectionProvider } from "#/components/ui/direction";
import { TooltipProvider } from "#/components/ui/tooltip";
import { globalMetadata } from "#/lib/build-metadata";
import { currentDir, currentLocale } from "#/lib/i18n";

import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () =>
    globalMetadata(
      {},
      {
        links: [
          { rel: "stylesheet", href: appCss },
          {
            rel: "alternate",
            type: "text/plain",
            href: localizeUrl("/llms.txt", { locale: currentLocale() }).href,
            title: "LLM-readable summary",
          },
          {
            rel: "author",
            href: localizeUrl("/humans.txt", { locale: currentLocale() }).href,
          },
        ],
        scripts: [{ children: THEME_SCRIPT }],
      }
    ),
  shellComponent: RootComponent,
  notFoundComponent: PublicNotFound,
});

function RootComponent({ children }: { children: React.ReactNode }) {
  const dirValue = currentDir();
  return (
    <html lang={currentLocale()} dir={dirValue} suppressHydrationWarning>
      <head>
        <HeadContent />
        <noscript>
          <style>{`[style*="opacity"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <DirectionProvider direction={dirValue}>
          <MotionProvider>
            <ThemeProvider>
              <TooltipProvider>
                <a
                  href="#main"
                  className="sr-only focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-4 focus:z-60 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
                >
                  {msg.common_skip_to_content()}
                </a>
                {children}
              </TooltipProvider>
            </ThemeProvider>
          </MotionProvider>
        </DirectionProvider>
        <TanStackDevtools
          config={{
            position: "bottom-right",
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
