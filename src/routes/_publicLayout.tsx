import { createFileRoute, Outlet } from "@tanstack/react-router";

import { BackToTop } from "#/components/fx/back-to-top";
import { ScrollProgress } from "#/components/fx/scroll-progress";
import { PageTransition } from "#/components/motion/page-transition";
import { Footer } from "#/components/shared/Footer";
import { Navbar } from "#/components/shared/Navbar";

export const Route = createFileRoute("/_publicLayout")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
