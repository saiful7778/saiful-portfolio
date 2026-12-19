import {
  createFileRoute,
  Link,
  Outlet,
  redirect,
} from "@tanstack/react-router";

import { FieldDescription } from "#/components/ui/field";
import { DEFAULT_AUTH_PATH } from "#/constant";
import { pageMetadata } from "#/lib/build-metadata";

export const Route = createFileRoute("/_authLayout")({
  beforeLoad: ({ context }) => {
    if (context.session && context.user) {
      throw redirect({ to: DEFAULT_AUTH_PATH, replace: true });
    }
  },
  head: ({ match }) =>
    pageMetadata({
      title: "Authentication",
      alternates: { canonical: match.pathname },
    }),
  component: AuthLayout,
});

function AuthLayout() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div>
          <Outlet />
        </div>
        <FieldDescription className="px-6 text-center">
          By clicking continue, you agree to our{" "}
          <Link className="link" to=".">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link className="link" to=".">
            Privacy Policy
          </Link>
        </FieldDescription>
      </div>
    </div>
  );
}
