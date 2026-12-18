import * as msg from "#paraglide/messages";

export const PAGES = () =>
  [
    {
      path: "/",
      label: msg.nav_home(),
      summary: msg.nav_home_summary(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      path: "/works",
      label: msg.nav_work(),
      summary: msg.nav_work_summary(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      path: "/case-studies",
      label: msg.nav_case_studies(),
      summary: msg.nav_case_studies_summary(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      path: "/services",
      label: msg.nav_services(),
      summary: msg.nav_services_summary(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      path: "/about",
      label: msg.nav_about(),
      summary: msg.nav_about_summary(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/stack",
      label: msg.nav_stack(),
      summary: msg.nav_stack_summary(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/contact",
      label: msg.nav_contact(),
      summary: msg.nav_contact_summary(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ] as const;
