import type { BreadcrumbRouteType } from "#/types";

export const THEME_COLOR_DARK = "#0d0e0e";
export const THEME_COLOR_LIGHT = "#fbfaf8";
export const BACKGROUND_COLOR = "#fbfaf8";

export const LINKEDIN_USERNAME = "saifulislamrafi";
export const GITHUB_USERNAME = "saiful7778";
export const X_USERNAME = "SaifulI16792848";
export const INSTAGRAM_USERNAME = "saifulislam_0088";
export const DEV_TO_USERNAME = "saiful7778";
export const MEDIUM_USERNAME = "@saiful.islam.rafi.88";

export const LINKEDIN_URL = `https://www.linkedin.com/in/${LINKEDIN_USERNAME}`;
export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;
export const X_URL = `https://x.com/${X_USERNAME}`;
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USERNAME}`;
export const DEV_TO_URL = `https://dev.to/${DEV_TO_USERNAME}`;
export const MEDIUM_URL = `https://medium.com/${MEDIUM_USERNAME}`;
export const PERSONAL_GMAIL = "saiful.islam.rafi.88@gmail.com";
export const PERSONAL_PHONE = "+8801325977677";
export const WHATSAPP_URL = "https://wa.me/8801325977677";
export const LOCATION = "Lakshmipur, Chattogram, Bangladesh";

export { PAGES } from "./pages";

export const DEFAULT_UNAUTH_PATH = "/sign-in";
export const DEFAULT_AUTH_PATH = "/dashboard";
export const RESET_PASSWORD_PATH = "/reset-password";
export const UPDATE_PASSWORD_PATH = "/dashboard/settings/update-password";
export const AUTH_ERROR_PAGE = "/auth-error";

export const breadcrumbRoutes: Array<BreadcrumbRouteType> = [
  {
    title: "Dashboard",
    path: "/dashboard",
    children: [
      {
        title: "All Users",
        path: "/dashboard/users",
      },
      {
        title: "Contacts",
        path: "/dashboard/contacts",
      },
      {
        title: "Roles and Permissions",
        path: "/dashboard/roles",
      },
      {
        title: "Profile",
        path: "/dashboard/profile",
      },
      {
        title: "Settings",
        path: "/dashboard/settings",
        children: [
          {
            title: "Profile",
            path: "/dashboard/settings/profile",
          },
          {
            title: "Update Password",
            path: "/dashboard/settings/update-password",
          },
          {
            title: "Sessions",
            path: "/dashboard/settings/sessions",
          },
        ],
      },
    ],
  },
];

export const DEFAULT_PAGE_INDEX = 1;
export const DEFAULT_PAGE_SIZE = 20;
