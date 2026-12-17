import * as msg from "#paraglide/messages";
import { Link } from "@tanstack/react-router";

import { Button } from "#/components/ui/button";

import { Aurora } from "../fx/aurora";
import { DotGrid } from "../fx/dot-grid";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function PublicNotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main"
        className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden pt-28 pb-16"
      >
        <Aurora />
        <DotGrid />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_50%_48%,color-mix(in_oklab,var(--brand)_13%,transparent),transparent_70%)]"
        />

        <div className="wrap">
          <p className="eyebrow mb-4">404</p>
          <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {msg.not_found_title()}
          </h1>
          <p className="mt-4 max-w-md text-muted-foreground text-pretty">
            {msg.not_found_body()}
          </p>

          <div className="mt-10">
            <Button
              variant="glow"
              size="lg"
              nativeButton={false}
              className="h-11 rounded-full px-6"
              render={<Link to="/" />}
            >
              {msg.nav_home()}
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
